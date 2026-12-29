"use client";

import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";
import { z } from "zod";
import {
  FaCheckCircle,
  FaEnvelope,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaShieldAlt,
} from "react-icons/fa";
import ResumeDownloadButton from "../../components/ResumeDownloadButton";
import { resumeProfile } from "../../lib/profile-data";

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/;
const DISPOSABLE_DOMAINS = [
  "tempmail",
  "throwaway",
  "guerrillamail",
  "10minutemail",
  "mailinator",
  "yopmail",
  "fakeinbox",
  "trashmail",
  "temp-mail",
  "getnada",
  "sharklasers",
  "mailnesia",
  "dispostable",
  "tempail",
  "mohmal",
  "emailondeck",
  "tempinbox",
];
const isDisposableEmail = (email) => {
  const domain = email.split("@")[1]?.toLowerCase() || "";
  return DISPOSABLE_DOMAINS.some((d) => domain.includes(d));
};

const phoneDigits = (s) => (s || "").replace(/\D/g, "");

const formSchema = z.object({
  fullName: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name is too long")
    .refine((v) => !/^\s+$/.test(v), "Name is required"),
  email: z
    .string()
    .min(1, "Email is required")
    .max(254, "Email is too long")
    .email("Please enter a valid email address")
    .refine((v) => EMAIL_REGEX.test(v), "Please enter a valid email address")
    .refine((v) => !isDisposableEmail(v), "Please use a work or permanent email address"),
  phone: z
    .string()
    .max(20, "Phone number is too long")
    .optional()
    .refine(
      (v) => !v || v.trim() === "" || phoneDigits(v).length >= 10,
      "If provided, enter at least 10 digits"
    ),
  subject: z
    .string()
    .min(1, "Subject is required")
    .max(200, "Subject is too long"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message is too long"),
});

export default function ContactPage() {
  const [showThankYou, setShowThankYou] = useState(false);
  const submitGuardRef = useRef(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
  const isEmailJsConfigured = Boolean(serviceId && templateId && publicKey);

  const onSubmit = async (data) => {
    if (submitGuardRef.current) return;
    submitGuardRef.current = true;
    try {
      if (!isEmailJsConfigured) {
        const body = [
          `From: ${data.fullName} <${data.email}>`,
          data.phone ? `Phone: ${data.phone}` : null,
          "",
          data.message,
        ]
          .filter((line) => line !== null)
          .join("\n");
        const mailto = `mailto:${resumeProfile.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailto;
        toast.success(`Opening your email client for ${resumeProfile.email}.`);
        form.reset();
        return;
      }
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: data.fullName,
          email: `${data.email} - Source: manmohanyadav.com`,
          phone: data.phone || "Not provided",
          subject: data.subject,
          message: data.message,
        },
        publicKey
      );
      form.reset();
      setShowThankYou(true);
      toast.success("Message sent — thank you for reaching out.");
    } catch (error) {
      console.error("Contact form error:", error);
      toast.error(`Could not send message. Please email ${resumeProfile.email} directly.`);
    } finally {
      submitGuardRef.current = false;
    }
  };

  return (
    <div className="min-h-screen py-16 sm:py-20">
      <div className="section-shell">
        <div className="border-b border-[var(--border-hairline)] pb-8">
          <h1 className="section-heading">
            Contact &amp; Leadership Inquiries
          </h1>
          <p className="section-lead">
            Open to Engineering Manager, Technical Lead, and Technical Project Manager roles across US Remote teams or Hybrid teams with mainland relocation (Dallas/TX, Seattle/WA, California, Oregon, Midwest).
          </p>
        </div>

        <section className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          <aside className="flex flex-col gap-6 lg:col-span-4">
            <div className="rounded-[var(--radius-panel)] bg-[var(--bg-ink)] p-6 text-white">
              <h2 className="font-display text-base font-bold text-white">
                Credentials &amp; Location
              </h2>
              <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-slate-200">
                <FaShieldAlt className="mt-1 shrink-0 text-[var(--accent-brand-bright)]" aria-hidden="true" />
                <span>{resumeProfile.clearance}</span>
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-300">
                {`Target locations: ${resumeProfile.relocationHubs.join(" · ")}. Working standard US mainland business hours.`}
              </p>
              <ResumeDownloadButton variant="primary" className="mt-5 w-full" />
            </div>

            <div className="editorial-panel p-6">
              <h2 className="font-display text-sm font-bold text-[var(--fg-primary)]">
                Direct Contact
              </h2>
              <div className="mt-4 space-y-3.5 text-sm text-[var(--fg-secondary)]">
                <div className="flex items-start gap-3">
                  <FaEnvelope className="mt-0.5 text-[var(--accent-brand)]" aria-hidden="true" />
                  <a href={`mailto:${resumeProfile.email}`} className="hover:text-[var(--accent-brand)]">
                    {resumeProfile.email}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <FaPhoneAlt className="mt-0.5 text-[var(--accent-brand)]" aria-hidden="true" />
                  <a href={resumeProfile.phoneHref} className="tabular-nums hover:text-[var(--accent-brand)]">
                    {resumeProfile.phone}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <FaLinkedin className="mt-0.5 text-[var(--accent-brand)]" aria-hidden="true" />
                  <a
                    href={resumeProfile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--accent-brand)]"
                  >
                    {resumeProfile.linkedinDisplay}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="mt-0.5 text-[var(--accent-brand)]" aria-hidden="true" />
                  <span>{resumeProfile.location}</span>
                </div>
              </div>
            </div>
          </aside>

          <section className="editorial-panel p-7 sm:p-8 lg:col-span-8">
            <h2 className="font-display text-xl font-bold text-[var(--fg-primary)]">
              Send a Message
            </h2>
            <p className="mt-1.5 text-sm text-[var(--fg-muted)]">
              {isEmailJsConfigured
                ? "Share role details, team context, or a link to schedule an intro call."
                : `Submitting opens your email client prefilled for ${resumeProfile.email}.`}
            </p>

            <form className="mt-7 space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="mb-1.5 block text-sm font-semibold text-[var(--fg-primary)]">
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    {...form.register("fullName")}
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    aria-invalid={Boolean(form.formState.errors.fullName)}
                    className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--fg-primary)]"
                  />
                  <ErrorMessage
                    errors={form.formState.errors}
                    name="fullName"
                    render={({ message }) => <p className="mt-1 text-xs text-red-600">{message}</p>}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-[var(--fg-primary)]">
                    Email
                  </label>
                  <input
                    id="email"
                    {...form.register("email")}
                    type="email"
                    autoComplete="email"
                    spellCheck={false}
                    placeholder="name@company.com"
                    aria-invalid={Boolean(form.formState.errors.email)}
                    className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--fg-primary)]"
                  />
                  <ErrorMessage
                    errors={form.formState.errors}
                    name="email"
                    render={({ message }) => <p className="mt-1 text-xs text-red-600">{message}</p>}
                  />
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-[var(--fg-primary)]">
                    Phone <span className="font-normal text-[var(--fg-muted)]">(optional)</span>
                  </label>
                  <input
                    id="phone"
                    {...form.register("phone")}
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="Optional callback number"
                    aria-invalid={Boolean(form.formState.errors.phone)}
                    className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--fg-primary)]"
                  />
                  <ErrorMessage
                    errors={form.formState.errors}
                    name="phone"
                    render={({ message }) => <p className="mt-1 text-xs text-red-600">{message}</p>}
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="mb-1.5 block text-sm font-semibold text-[var(--fg-primary)]">
                    Subject
                  </label>
                  <input
                    id="subject"
                    {...form.register("subject")}
                    type="text"
                    autoComplete="off"
                    placeholder="Role, company, or intro topic"
                    aria-invalid={Boolean(form.formState.errors.subject)}
                    className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--fg-primary)]"
                  />
                  <ErrorMessage
                    errors={form.formState.errors}
                    name="subject"
                    render={({ message }) => <p className="mt-1 text-xs text-red-600">{message}</p>}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-[var(--fg-primary)]">
                  Message
                </label>
                <textarea
                  id="message"
                  {...form.register("message")}
                  rows="5"
                  placeholder="Share role scope, location/remote details, or a time to connect..."
                  aria-invalid={Boolean(form.formState.errors.message)}
                  className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--fg-primary)]"
                />
                <ErrorMessage
                  errors={form.formState.errors}
                  name="message"
                  render={({ message }) => <p className="mt-1 text-xs text-red-600">{message}</p>}
                />
              </div>

              <button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="inline-flex w-full items-center justify-center rounded-[var(--radius-control)] bg-[var(--bg-ink)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--bg-ink-elevated)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {form.formState.isSubmitting ? "Sending Message..." : "Send Message"}
              </button>
            </form>
          </section>
        </section>

        {showThankYou && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={() => setShowThankYou(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="thank-you-title"
          >
            <div
              className="w-full max-w-md rounded-xl border border-[var(--border-hairline)] bg-white p-8 text-center shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex justify-center">
                <FaCheckCircle className="text-4xl text-[var(--accent-brand)]" aria-hidden="true" />
              </div>
              <h2 id="thank-you-title" className="font-display text-xl font-bold text-[var(--fg-primary)]">
                Message received
              </h2>
              <p className="mt-2 text-sm text-[var(--fg-muted)]">
                Thank you for reaching out. I&apos;ll respond promptly.
              </p>
              <button
                type="button"
                onClick={() => setShowThankYou(false)}
                className="mt-6 rounded-lg bg-[var(--bg-ink)] px-6 py-2.5 text-sm font-semibold text-white"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
