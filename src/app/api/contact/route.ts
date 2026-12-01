import { NextRequest, NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import nodemailer from "nodemailer";
import { contactFormSchema } from "@/lib/contact-schema";
import { siteContent } from "@/content/site";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX = 5;
const MIN_FILL_TIME_MS = 2000;

const ipBuckets = new Map<string, number[]>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string, now: number): boolean {
  const timestamps = ipBuckets.get(ip) ?? [];
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    ipBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipBuckets.set(ip, recent);
  return false;
}

async function sendNotificationEmail(record: {
  id: string;
  createdAt: string;
  fullName: string;
  email: string;
  phone: string;
  service: string;
  preferredDate: string;
  message: string;
}) {
  const toEmail = process.env.CONTACT_TO_EMAIL || siteContent.brand.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || `Pipevora <${siteContent.brand.email}>`;

  const subject = `New Service Request: ${record.service} — ${record.fullName}`;
  const textBody = [
    `Request ID: ${record.id}`,
    `Submitted: ${record.createdAt}`,
    `Name: ${record.fullName}`,
    `Email: ${record.email}`,
    `Phone: ${record.phone || "Not provided"}`,
    `Service Needed: ${record.service}`,
    `Preferred Date: ${record.preferredDate || "Not specified"}`,
    "",
    "Message:",
    record.message || "(No message provided)",
  ].join("\n");

  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: record.email,
        subject,
        text: textBody,
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      throw new Error(`Resend error (${res.status}): ${detail}`);
    }
    return { delivered: true, provider: "resend" as const };
  }

  const smtpHost = process.env.SMTP_HOST;
  if (smtpHost) {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth:
        process.env.SMTP_USER && process.env.SMTP_PASS
          ? {
              user: process.env.SMTP_USER,
              pass: process.env.SMTP_PASS,
            }
          : undefined,
    });

    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      replyTo: record.email,
      subject,
      text: textBody,
    });
    return { delivered: true, provider: "smtp" as const };
  }

  return { delivered: false, provider: "stored-only" as const };
}

export async function POST(request: NextRequest) {
  const now = Date.now();
  const ip = getClientIp(request);

  if (isRateLimited(ip, now)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Spam protection: honeypot field must remain empty
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json({ error: "Submission rejected." }, { status: 400 });
  }

  // Spam protection: enforce minimum 2s fill time
  if (
    typeof data.startedAt !== "number" ||
    !Number.isFinite(data.startedAt) ||
    now - data.startedAt < MIN_FILL_TIME_MS
  ) {
    return NextResponse.json(
      { error: "Submission completed too quickly. Please try again." },
      { status: 400 }
    );
  }

  const record = {
    id: crypto.randomUUID(),
    createdAt: new Date(now).toISOString(),
    ip,
    fullName: data.fullName,
    email: data.email,
    phone: data.phone,
    service: data.service,
    preferredDate: data.preferredDate,
    message: data.message,
  };

  try {
    const dataDir = path.join(process.cwd(), "data");
    await mkdir(dataDir, { recursive: true });
    await appendFile(
      path.join(dataDir, "service-requests.jsonl"),
      JSON.stringify(record) + "\n",
      "utf8"
    );

    const delivery = await sendNotificationEmail(record);

    return NextResponse.json(
      {
        ok: true,
        id: record.id,
        delivery: delivery.provider,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Contact submission error:", err);
    return NextResponse.json(
      { error: "Failed to process service request." },
      { status: 500 }
    );
  }
}
