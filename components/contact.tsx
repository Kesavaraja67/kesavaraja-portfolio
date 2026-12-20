"use client";

import { useState } from "react";
import { ArrowClockwise, ArrowUpRight, CheckCircle, WarningCircle } from "@phosphor-icons/react";
import { siteConfig } from "@/content/site";
import { contactSchema, PROJECT_NEED_OPTIONS, type ProjectNeed } from "@/lib/contact-schema";
import { ActionButton } from "@/components/ui/action-button";
import { Reveal } from "@/components/motion/reveal";

type FormStatus = "idle" | "submitting" | "success" | "error";

interface FieldErrors {
  name?: string;
  email?: string;
  need?: string;
  message?: string;
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [need, setNeed] = useState<ProjectNeed>("Website");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");
  const [rateInfo, setRateInfo] = useState<{ remaining: number; limit: number } | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors({});
    setServerError("");

    const parsed = contactSchema.safeParse({ name, email, need, message, website: honeypot });
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof FieldErrors;
        if (field && !nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
        remaining?: number;
        limit?: number;
        fieldErrors?: FieldErrors;
      };

      if (typeof payload.remaining === "number" && typeof payload.limit === "number") {
        setRateInfo({ remaining: payload.remaining, limit: payload.limit });
      }

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setServerError(
          payload.error || "Could not send your message right now. Please email directly."
        );
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setServerError("Network error while sending. Please email directly.");
      setStatus("error");
    }
  };

  const handleSendAnother = () => {
    setMessage("");
    setErrors({});
    setServerError("");
    setStatus("idle");
  };

  return (
    <section
      id="contact"
      className="surface-lines border-b-[1.5px] border-[var(--border-strong)] bg-[var(--band-contact)] py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
        <Reveal className="lg:col-span-5">
          <h2 className="font-display max-w-md text-[clamp(2.5rem,4.8vw,4.35rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.025em] text-[var(--ink)]">
            {siteConfig.contact.heading}
          </h2>
          <p className="mt-4 max-w-[40ch] text-base leading-relaxed text-[var(--muted)]">
            {siteConfig.contact.subtext}
          </p>

          <p className="mt-6 text-sm font-medium text-[var(--ink)]">{siteConfig.availability}</p>

          <div className="mt-8 flex flex-col items-start gap-2 border-t-[1.5px] border-[var(--border-strong)] pt-6">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex min-h-[44px] items-center text-base font-semibold text-[var(--ink)] underline decoration-[var(--accent)] decoration-2 underline-offset-4 cta-ease hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              {siteConfig.email}
            </a>
            <div className="flex items-center gap-6">
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-[var(--ink)] cta-ease hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span>GitHub</span>
                <ArrowUpRight
                  size={15}
                  weight="bold"
                  aria-hidden="true"
                  className="cta-ease group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-[var(--ink)] cta-ease hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight
                  size={15}
                  weight="bold"
                  aria-hidden="true"
                  className="cta-ease group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          {status === "success" ? (
            <div
              role="status"
              className="panel-pop-in rounded-[16px] border-[1.5px] border-[var(--border-strong)] bg-[var(--surface)] p-8 shadow-[6px_6px_0_var(--plate-shadow)]"
            >
              <CheckCircle size={30} className="text-[var(--success)]" aria-hidden="true" />
              <h3 className="font-display mt-4 text-3xl font-extrabold uppercase text-[var(--ink)]">
                Message received
              </h3>
              <p className="mt-2 max-w-[46ch] text-base text-[var(--muted)]">
                Thanks for reaching out. Your project note has been sent to {siteConfig.email}.
              </p>
              {rateInfo && (
                <p className="mt-3 font-mono text-xs text-[var(--muted)]">
                  {rateInfo.remaining} of {rateInfo.limit} messages remaining this minute.
                </p>
              )}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleSendAnother}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border-[1.5px] border-[var(--border-strong)] bg-[var(--bg)] px-4 text-sm font-semibold text-[var(--ink)] cta-ease hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <ArrowClockwise size={16} weight="bold" aria-hidden="true" />
                  <span>Send another message</span>
                </button>
              </div>
            </div>
          ) : (
            <form
              noValidate
              onSubmit={handleSubmit}
              className="panel-pop-in space-y-5 rounded-[16px] border-[1.5px] border-[var(--border-strong)] bg-[var(--surface)] p-6 shadow-[6px_6px_0_var(--plate-shadow)] sm:p-8"
            >
              {/* Honeypot field named neutrally so browser autofill never trips it */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-ref-token">Leave blank</label>
                <input
                  id="contact-ref-token"
                  name="contact_ref_token"
                  type="text"
                  tabIndex={-1}
                  autoComplete="new-password"
                  data-lpignore="true"
                  data-1p-ignore="true"
                  data-form-type="other"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-name" className="text-sm font-semibold text-[var(--ink)]">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-describedby={errors.name ? "contact-name-error" : "contact-name-help"}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Your name"
                    className="min-h-[46px] w-full rounded-[10px] border-[1.5px] border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  />
                  <span id="contact-name-help" className="text-xs text-[var(--muted)]">
                    Your name or company name.
                  </span>
                  {errors.name && (
                    <p id="contact-name-error" className="text-xs font-medium text-[var(--error)]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-email"
                    className="text-sm font-semibold text-[var(--ink)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-describedby={errors.email ? "contact-email-error" : "contact-email-help"}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@company.com"
                    className="min-h-[46px] w-full rounded-[10px] border-[1.5px] border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  />
                  <span id="contact-email-help" className="text-xs text-[var(--muted)]">
                    Where I should reply.
                  </span>
                  {errors.email && (
                    <p id="contact-email-error" className="text-xs font-medium text-[var(--error)]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="contact-need" className="text-sm font-semibold text-[var(--ink)]">
                  What do you need
                </label>
                <select
                  id="contact-need"
                  name="need"
                  value={need}
                  onChange={(e) => setNeed(e.target.value as ProjectNeed)}
                  aria-describedby={errors.need ? "contact-need-error" : "contact-need-help"}
                  aria-invalid={Boolean(errors.need)}
                  className="min-h-[46px] w-full rounded-[10px] border-[1.5px] border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  {PROJECT_NEED_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <span id="contact-need-help" className="text-xs text-[var(--muted)]">
                  Pick the closest category for your project.
                </span>
                {errors.need && (
                  <p id="contact-need-error" className="text-xs font-medium text-[var(--error)]">
                    {errors.need}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-message"
                  className="text-sm font-semibold text-[var(--ink)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-describedby={
                    errors.message ? "contact-message-error" : "contact-message-help"
                  }
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Share what you want built, key features, or any live links."
                  className="w-full rounded-[10px] border-[1.5px] border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                />
                <span id="contact-message-help" className="text-xs text-[var(--muted)]">
                  A short summary is enough to start. Up to 3 messages per minute.
                </span>
                {errors.message && (
                  <p id="contact-message-error" className="text-xs font-medium text-[var(--error)]">
                    {errors.message}
                  </p>
                )}
              </div>

              {status === "error" && serverError && (
                <div
                  role="alert"
                  className="panel-pop-in flex flex-col gap-2 rounded-[10px] border-[1.5px] border-[var(--error)] bg-[var(--bg)] p-4 text-sm text-[var(--ink)]"
                >
                  <div className="flex items-center gap-2 font-medium text-[var(--error)]">
                    <WarningCircle size={18} aria-hidden="true" />
                    <span>{serverError}</span>
                  </div>
                  <p className="text-xs text-[var(--muted)]">
                    Direct fallback:{" "}
                    <a
                      href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                        `Project inquiry (${need})`
                      )}`}
                      className="font-semibold text-[var(--accent)] underline"
                    >
                      Email {siteConfig.email}
                    </a>
                  </p>
                </div>
              )}

              <div className="pt-1">
                <ActionButton
                  type="submit"
                  disabled={status === "submitting"}
                  label={status === "submitting" ? "Sending..." : siteConfig.ctaPrimary}
                />
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
