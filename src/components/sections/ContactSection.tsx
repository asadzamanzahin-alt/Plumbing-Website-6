"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { siteContent } from "@/content/site";
import {
  contactFormSchema,
  getTodayLocalISO,
  SERVICE_OPTIONS,
  type ContactFormValues,
} from "@/lib/contact-schema";
import { Reveal } from "@/components/MotionReveal";

function FormFieldMotion({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ContactSectionInner() {
  const { contact, brand } = siteContent;
  const searchParams = useSearchParams();
  const prefersReduced = useReducedMotion();

  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [liveMessage, setLiveMessage] = useState("");
  const startedAtRef = useRef<number>(Date.now());
  const minDate = getTodayLocalISO();

  const preselectedService = searchParams.get("service") ?? "";
  const validInitialService = (SERVICE_OPTIONS as readonly string[]).includes(
    preselectedService
  )
    ? preselectedService
    : "";

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    shouldFocusError: true,
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      service: validInitialService,
      preferredDate: "",
      message: "",
      website: "",
    },
  });

  useEffect(() => {
    if (
      preselectedService &&
      (SERVICE_OPTIONS as readonly string[]).includes(preselectedService)
    ) {
      setValue("service", preselectedService, { shouldValidate: false });
    }
  }, [preselectedService, setValue]);

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitStatus("idle");
    setLiveMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          startedAt: startedAtRef.current,
        }),
      });

      if (!response.ok) {
        setSubmitStatus("error");
        setLiveMessage(
          `Something went wrong. Please try again or call ${brand.phoneDisplay}.`
        );
        return;
      }

      setSubmitStatus("success");
      setLiveMessage(
        "Thanks! We have received your request. Our team will contact you shortly to confirm the details."
      );
    } catch {
      setSubmitStatus("error");
      setLiveMessage(
        `Something went wrong. Please try again or call ${brand.phoneDisplay}.`
      );
    }
  };

  const handleResetSuccess = () => {
    reset({
      fullName: "",
      email: "",
      phone: "",
      service: "",
      preferredDate: "",
      message: "",
      website: "",
    });
    startedAtRef.current = Date.now();
    setSubmitStatus("idle");
    setLiveMessage("");
  };

  return (
    <section
      id="contact"
      className="scroll-mt-[72px] bg-white px-[20px] py-[96px] min-[810px]:px-[32px] min-[1200px]:px-[40px]"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-[40px] min-[1200px]:grid-cols-[516px_620px] min-[1200px]:gap-[64px]">
        {/* Left info column */}
        <Reveal>
          <div>
            <p className="type-eyebrow">{contact.eyebrow}</p>
            <h2 className="type-h2 mt-3">{contact.heading}</h2>
            <p className="type-lead mt-4">{contact.lead}</p>

            <div className="mt-10 flex flex-col gap-[20px]">
              <div className="flex items-center gap-4">
                <div
                  className="inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[12px] bg-[#C9CCF8]"
                  aria-hidden="true"
                >
                  <Phone className="h-[20px] w-[20px] text-[#6B67F0]" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[14px] leading-[20px] text-[#545871]">
                    Phone
                  </p>
                  <a
                    href={brand.phoneHref}
                    className="mt-0.5 inline-block text-[15px] font-semibold leading-[22px] text-[#6B67F0] transition-colors hover:text-[#5A56E0]"
                  >
                    {brand.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div
                  className="inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[12px] bg-[#C9CCF8]"
                  aria-hidden="true"
                >
                  <Mail className="h-[20px] w-[20px] text-[#6B67F0]" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[14px] leading-[20px] text-[#545871]">
                    Email
                  </p>
                  <a
                    href={brand.emailHref}
                    className="mt-0.5 inline-block text-[15px] font-semibold leading-[22px] text-[#6B67F0] transition-colors hover:text-[#5A56E0]"
                  >
                    {brand.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div
                  className="inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[12px] bg-[#C9CCF8]"
                  aria-hidden="true"
                >
                  <MapPin className="h-[20px] w-[20px] text-[#6B67F0]" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[14px] leading-[20px] text-[#545871]">
                    Service Area
                  </p>
                  <p className="mt-0.5 text-[15px] font-semibold leading-[22px] text-[#14162B]">
                    {brand.serviceAreaFull}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right form card */}
        <Reveal delay={0.08}>
          <div className="rounded-[18px] border border-[#EEF0F6] bg-white p-[24px] shadow-[0_1px_2px_rgba(20,22,43,0.05),0_12px_32px_rgba(20,22,43,0.06)] min-[810px]:p-[32px]">
            <div aria-live="polite" className="visually-hidden">
              {liveMessage}
            </div>

            {submitStatus === "success" ? (
              <motion.div
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: prefersReduced ? 0 : 0.35 }}
                className="flex min-h-[380px] flex-col items-center justify-center px-4 py-8 text-center"
              >
                <CheckCircle2
                  className="h-12 w-12 text-[#6B67F0]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <h3 className="type-h3 mt-5">
                  Thanks! We’ve received your request.
                </h3>
                <p className="type-body mt-2 max-w-[380px]">
                  Our team will contact you shortly to confirm the details.
                </p>
                <button
                  type="button"
                  onClick={handleResetSuccess}
                  className="mt-6 cursor-pointer text-[15px] font-medium text-[#6B67F0] underline underline-offset-4 transition-colors hover:text-[#5A56E0]"
                >
                  Send another request
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                method="POST"
                noValidate
                className="flex flex-col gap-[20px]"
              >
                {submitStatus === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-[8px] border border-[#E5484D]/35 bg-[#FEECEE] px-4 py-3 text-[14px] leading-[20px] text-[#B42318]"
                  >
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Something went wrong. Please try again or call{" "}
                      <a
                        href={brand.phoneHref}
                        className="font-semibold underline"
                      >
                        {brand.phoneDisplay}
                      </a>
                      .
                    </span>
                  </div>
                )}

                {/* Honeypot field hidden from screen readers and keyboard focus */}
                <div className="visually-hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register("website")}
                  />
                </div>

                {/* Row 1: Full Name | Email Address */}
                <div className="grid grid-cols-1 gap-[16px] min-[810px]:grid-cols-2">
                  <FormFieldMotion>
                    <label
                      htmlFor="fullName"
                      className="mb-[8px] block text-[14px] font-medium leading-[18.2px] text-[#14162B]"
                    >
                      Full Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="Jane Smith"
                      autoComplete="name"
                      required
                      aria-required="true"
                      aria-invalid={errors.fullName ? "true" : "false"}
                      aria-describedby={
                        errors.fullName ? "fullName-error" : undefined
                      }
                      className="pipevora-input"
                      {...register("fullName")}
                    />
                    {errors.fullName && (
                      <p
                        id="fullName-error"
                        className="mt-1.5 text-[13px] leading-[18px] text-[#E5484D]"
                      >
                        {errors.fullName.message}
                      </p>
                    )}
                  </FormFieldMotion>

                  <FormFieldMotion delay={0.04}>
                    <label
                      htmlFor="email"
                      className="mb-[8px] block text-[14px] font-medium leading-[18.2px] text-[#14162B]"
                    >
                      Email Address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="jane@example.com"
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      required
                      aria-required="true"
                      aria-invalid={errors.email ? "true" : "false"}
                      aria-describedby={
                        errors.email ? "email-error" : undefined
                      }
                      className="pipevora-input"
                      {...register("email")}
                    />
                    {errors.email && (
                      <p
                        id="email-error"
                        className="mt-1.5 text-[13px] leading-[18px] text-[#E5484D]"
                      >
                        {errors.email.message}
                      </p>
                    )}
                  </FormFieldMotion>
                </div>

                {/* Row 2: Phone Number | Service Needed */}
                <div className="grid grid-cols-1 gap-[16px] min-[810px]:grid-cols-2">
                  <FormFieldMotion delay={0.08}>
                    <label
                      htmlFor="phone"
                      className="mb-[8px] block text-[14px] font-medium leading-[18.2px] text-[#14162B]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      inputMode="tel"
                      placeholder="(555) 000-0000"
                      autoComplete="tel"
                      aria-invalid={errors.phone ? "true" : "false"}
                      aria-describedby={
                        errors.phone ? "phone-error" : undefined
                      }
                      className="pipevora-input"
                      {...register("phone")}
                    />
                    {errors.phone && (
                      <p
                        id="phone-error"
                        className="mt-1.5 text-[13px] leading-[18px] text-[#E5484D]"
                      >
                        {errors.phone.message}
                      </p>
                    )}
                  </FormFieldMotion>

                  <FormFieldMotion delay={0.12}>
                    <label
                      htmlFor="service"
                      className="mb-[8px] block text-[14px] font-medium leading-[18.2px] text-[#14162B]"
                    >
                      Service Needed <span aria-hidden="true">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="service"
                        required
                        aria-required="true"
                        aria-invalid={errors.service ? "true" : "false"}
                        aria-describedby={
                          errors.service ? "service-error" : undefined
                        }
                        className="pipevora-input appearance-none pr-10"
                        {...register("service")}
                      >
                        <option value="">Select a service</option>
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-3.5 top-1/2 h-[16px] w-[16px] -translate-y-1/2 text-[#545871]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>
                    {errors.service && (
                      <p
                        id="service-error"
                        className="mt-1.5 text-[13px] leading-[18px] text-[#E5484D]"
                      >
                        {errors.service.message}
                      </p>
                    )}
                  </FormFieldMotion>
                </div>

                {/* Row 3: Preferred Appointment Date */}
                <FormFieldMotion delay={0.16}>
                  <label
                    htmlFor="preferredDate"
                    className="mb-[8px] block text-[14px] font-medium leading-[18.2px] text-[#14162B]"
                  >
                    Preferred Appointment Date
                  </label>
                  <input
                    id="preferredDate"
                    type="date"
                    min={minDate}
                    aria-invalid={errors.preferredDate ? "true" : "false"}
                    aria-describedby={
                      errors.preferredDate ? "preferredDate-error" : undefined
                    }
                    className="pipevora-input"
                    {...register("preferredDate")}
                  />
                  {errors.preferredDate && (
                    <p
                      id="preferredDate-error"
                      className="mt-1.5 text-[13px] leading-[18px] text-[#E5484D]"
                    >
                      {errors.preferredDate.message}
                    </p>
                  )}
                </FormFieldMotion>

                {/* Row 4: Message */}
                <FormFieldMotion delay={0.2}>
                  <label
                    htmlFor="message"
                    className="mb-[8px] block text-[14px] font-medium leading-[18.2px] text-[#14162B]"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    placeholder="Describe the issue, where it is in the property, and any useful details."
                    aria-invalid={errors.message ? "true" : "false"}
                    aria-describedby={
                      errors.message ? "message-error" : undefined
                    }
                    className="pipevora-input pipevora-textarea"
                    {...register("message")}
                  />
                  {errors.message && (
                    <p
                      id="message-error"
                      className="mt-1.5 text-[13px] leading-[18px] text-[#E5484D]"
                    >
                      {errors.message.message}
                    </p>
                  )}
                </FormFieldMotion>

                {/* Row 5: Submit button */}
                <FormFieldMotion delay={0.24}>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-base btn-dark !h-[46px] w-full disabled:cursor-not-allowed disabled:opacity-75"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Sending…</span>
                      </>
                    ) : (
                      <span>Request a Service</span>
                    )}
                  </button>
                </FormFieldMotion>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <Suspense
      fallback={
        <section
          id="contact"
          className="scroll-mt-[72px] bg-white px-[20px] py-[96px] min-[810px]:px-[32px] min-[1200px]:px-[40px]"
        >
          <div className="mx-auto min-h-[560px] max-w-[1200px]" />
        </section>
      }
    >
      <ContactSectionInner />
    </Suspense>
  );
}
