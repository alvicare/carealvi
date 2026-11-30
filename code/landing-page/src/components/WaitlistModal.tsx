"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

const PRIVACY_VERSION = "2026-11-30";
const TERMS_VERSION = "2026-11-30";

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface WaitlistResponse {
  success?: boolean;
  referenceId?: string;
  confirmationEmailSent?: boolean;
  error?: string;
}

export function WaitlistModal({ isOpen, onClose }: WaitlistModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [confirmationEmailSent, setConfirmationEmailSent] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [error, setError] = useState("");
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const canFillForm = termsAccepted && privacyConsent;

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !submitting) onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, submitting]);

  const resetAndClose = () => {
    setName("");
    setEmail("");
    setTermsAccepted(false);
    setPrivacyConsent(false);
    setSubmitted(false);
    setReferenceId("");
    setConfirmationEmailSent(false);
    setError("");
    onClose();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (!canFillForm || submitting) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          termsAccepted,
          privacyConsent,
          termsVersion: TERMS_VERSION,
          privacyVersion: PRIVACY_VERSION,
        }),
      });
      const result = (await response.json()) as WaitlistResponse;
      if (!response.ok || !result.success || !result.referenceId) {
        throw new Error(result.error || "We couldn’t send your request. Please try again.");
      }
      setReferenceId(result.referenceId);
      setConfirmationEmailSent(Boolean(result.confirmationEmailSent));
      setSubmitted(true);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "We couldn’t send your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/45 p-0 backdrop-blur-sm sm:items-center sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !submitting) resetAndClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="waitlist-title"
        aria-describedby="waitlist-intro"
        className="relative max-h-[92dvh] w-full max-w-[500px] overflow-y-auto overscroll-contain rounded-t-[24px] border border-divider bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-[0_24px_64px_rgba(0,0,0,.18)] sm:rounded-[24px] sm:p-7"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={resetAndClose}
          disabled={submitting}
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-surface text-primary transition hover:bg-brand-pale focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal disabled:opacity-50"
          aria-label="Close waitlist form"
        >
          <span aria-hidden="true">×</span>
        </button>

        {!submitted ? (
          <>
            <div className="mb-5 flex items-center gap-2.5 pr-12">
              <img src="/alvicare-app-icon.svg" alt="" className="h-8 w-8 rounded-lg" />
              <span className="text-xs font-semibold tracking-[.14em] text-brand-deep">ALVICARE</span>
            </div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[.16em] text-brand-teal">Early access interest</p>
            <h2 id="waitlist-title" className="mb-2 pr-4 font-heading text-[clamp(25px,6vw,32px)] font-medium leading-tight tracking-[-.035em] text-brand-deep">
              Join the ALVI One waitlist
            </h2>
            <p id="waitlist-intro" className="mb-5 max-w-[420px] text-sm leading-6 text-muted">
              Leave your email and we’ll reply about your request. This is not an order or a guaranteed product reservation.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <fieldset className="rounded-2xl border border-divider bg-surface/70 p-4">
                <legend className="px-1 font-heading text-sm font-medium text-brand-deep">Before you continue</legend>
                <label className="flex cursor-pointer items-start gap-3 py-2">
                  <input
                    type="checkbox"
                    required
                    checked={termsAccepted}
                    onChange={(event) => setTermsAccepted(event.target.checked)}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-brand-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal"
                  />
                  <span className="text-[13px] leading-5 text-primary">
                    I agree to the <Link href="/terms" target="_blank" rel="noreferrer" className="font-semibold text-brand-teal underline underline-offset-2">Terms of Use</Link>.
                  </span>
                </label>
                <label className="flex cursor-pointer items-start gap-3 py-2">
                  <input
                    type="checkbox"
                    required
                    checked={privacyConsent}
                    onChange={(event) => setPrivacyConsent(event.target.checked)}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-brand-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal"
                  />
                  <span className="text-[13px] leading-5 text-primary">
                    I consent to using my name and email to handle this waitlist request, as explained in the <Link href="/privacy" target="_blank" rel="noreferrer" className="font-semibold text-brand-teal underline underline-offset-2">Privacy Policy</Link>.
                  </span>
                </label>
                <p className="pl-8 text-[11px] leading-4 text-muted">Tick both boxes to unlock the two short fields. We won’t send unrelated marketing email.</p>
              </fieldset>

              <fieldset disabled={!canFillForm || submitting} className="space-y-3 disabled:opacity-45">
                <legend className="sr-only">Your contact details</legend>
                <div>
                  <label htmlFor="waitlist-name" className="mb-1 block text-xs font-medium text-primary">Name <span className="font-normal text-muted">(optional)</span></label>
                  <input
                    id="waitlist-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={100}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your name"
                    className="h-12 w-full rounded-xl border border-divider bg-white px-3.5 text-base text-primary placeholder:text-muted/70 focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/20 disabled:cursor-not-allowed"
                  />
                </div>
                <div>
                  <label htmlFor="waitlist-email" className="mb-1 block text-xs font-medium text-primary">Email address</label>
                  <input
                    id="waitlist-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    maxLength={254}
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="h-12 w-full rounded-xl border border-divider bg-white px-3.5 text-base text-primary placeholder:text-muted/70 focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/20 disabled:cursor-not-allowed"
                  />
                </div>
              </fieldset>

              {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm leading-5 text-red-800">{error}</p>}

              <button
                type="submit"
                disabled={!canFillForm || submitting}
                className="flex min-h-12 w-full items-center justify-center rounded-full bg-brand-teal px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(15,118,110,.2)] transition hover:bg-brand-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal disabled:cursor-not-allowed disabled:opacity-45"
              >
                {submitting ? "Sending request…" : "Join the waitlist"}
              </button>
              <p className="text-center text-[11px] leading-4 text-muted">You can withdraw your request by emailing <a className="font-medium text-brand-teal underline underline-offset-2" href="mailto:alvicarebot@gmail.com">alvicarebot@gmail.com</a>.</p>
            </form>
          </>
        ) : (
          <div className="py-6 text-center sm:py-8">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full border border-brand-mint-bright bg-brand-pale text-2xl text-brand-teal" aria-hidden="true">✓</div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[.16em] text-brand-teal">Request received</p>
            <h2 id="waitlist-title" className="mb-3 font-heading text-2xl font-medium tracking-[-.03em] text-brand-deep">Thanks for your interest.</h2>
            <p id="waitlist-intro" className="mx-auto mb-5 max-w-sm text-sm leading-6 text-muted">
              {confirmationEmailSent ? `We sent an acknowledgement to ${email}.` : "The team has received your request."} No purchase or product reservation has been made.
            </p>
            <p className="mb-6 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-xl border border-divider bg-surface px-4 py-3 text-xs text-muted">
              Reference <span className="break-all font-mono font-semibold text-brand-deep">{referenceId}</span>
            </p>
            <button type="button" onClick={resetAndClose} className="mx-auto flex min-h-11 w-full max-w-xs items-center justify-center rounded-full bg-brand-teal px-6 text-sm font-semibold text-white transition hover:bg-brand-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal">Done</button>
          </div>
        )}
      </section>
    </div>
  );
}
