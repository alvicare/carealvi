import React, { ReactNode } from "react";
import Link from "next/link";

interface LegalPageShellProps {
  title: string;
  eyebrow: string;
  summary: string;
  children: ReactNode;
}

export function LegalPageShell({ title, eyebrow, summary, children }: LegalPageShellProps) {
  return (
    <main className="min-h-screen bg-surface px-4 pb-16 pt-8 text-primary sm:px-8 sm:pt-12">
      <div className="mx-auto max-w-4xl">
        <header className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="inline-flex min-h-11 items-center gap-2.5 rounded-full pr-3 text-sm font-semibold tracking-[.08em] text-brand-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-teal">
            <img src="/alvicare-app-icon.svg" alt="" className="h-8 w-8 rounded-lg" />
            ALVICARE
          </Link>
          <Link href="/" className="inline-flex min-h-11 items-center rounded-full border border-divider bg-white px-4 text-sm font-medium text-brand-deep transition hover:border-brand-mint-bright hover:text-brand-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal">
            Back to site
          </Link>
        </header>

        <article className="rounded-[24px] border border-divider bg-white p-5 shadow-[0_18px_60px_rgba(8,59,55,.06)] sm:rounded-[30px] sm:p-10 lg:p-14">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[.18em] text-brand-teal">{eyebrow}</p>
          <h1 className="mb-3 font-heading text-[clamp(32px,6vw,52px)] font-medium leading-[1.06] tracking-[-.04em] text-brand-deep">{title}</h1>
          <p className="max-w-3xl text-sm leading-6 text-muted sm:text-base sm:leading-7">{summary}</p>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[.12em] text-muted">Effective 30 November 2026 · Version 1.0</p>
          <div className="legal-copy mt-9 space-y-8 border-t border-divider pt-8">{children}</div>
          <footer className="mt-10 border-t border-divider pt-5 text-xs leading-5 text-muted">
            Questions? Email <a className="font-medium text-brand-teal underline underline-offset-2" href="mailto:alvicarebot@gmail.com">alvicarebot@gmail.com</a>.
          </footer>
        </article>
      </div>

    </main>
  );
}
