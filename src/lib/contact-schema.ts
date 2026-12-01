import { z } from "zod";
import { siteContent } from "@/content/site";

export const SERVICE_OPTIONS = siteContent.contact.serviceOptions;

export function getTodayLocalISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Please enter your full name.")
    .max(120, "Name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address.")
    .max(160, "Email must be 160 characters or fewer."),
  phone: z
    .string()
    .trim()
    .refine(
      (val) => {
        if (!val) return true;
        const digits = val.replace(/\D/g, "");
        return digits.length >= 7 && digits.length <= 15;
      },
      { message: "Please enter a valid phone number (7 to 15 digits)." }
    ),
  service: z
    .string()
    .trim()
    .min(1, "Please select a service needed.")
    .refine(
      (val) => (SERVICE_OPTIONS as readonly string[]).includes(val),
      { message: "Please select a valid service option." }
    ),
  preferredDate: z
    .string()
    .trim()
    .refine(
      (val) => {
        if (!val) return true;
        if (!/^\d{4}-\d{2}-\d{2}$/.test(val)) return false;
        return val >= getTodayLocalISO();
      },
      { message: "Preferred date cannot be in the past." }
    ),
  message: z
    .string()
    .trim()
    .max(2000, "Message must be 2,000 characters or fewer.")
    .optional()
    .default(""),
  website: z.string().optional().default(""),
  startedAt: z.number().optional(),
});

export type ContactFormValues = z.input<typeof contactFormSchema>;
export type ContactPayload = z.output<typeof contactFormSchema>;
