"use client";

import React from "react";
import VenomButton from "./VenomButton";

interface PreorderBannerProps {
  onOpenWaitlist: () => void;
}

export function PreorderBannerSection({ onOpenWaitlist }: PreorderBannerProps) {
  return (
    <section
      id="reserve"
      className="w-full py-20 sm:py-28 bg-surface border-t border-divider"
      aria-label="ALVI One Waitlist"
    >
      <div className="max-w-[1240px] mx-auto px-6 sm:px-12 md:px-16 text-center">
        <div className="max-w-[700px] mx-auto">
          <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-divider bg-white px-3 py-2 shadow-sm">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-teal" />
            <span className="text-left font-mono text-[10px] font-medium uppercase tracking-wide text-muted sm:text-[11px]">
              Early access · expression of interest only
            </span>
          </div>

          <h2
            className="font-normal text-brand-deep tracking-[-0.01em] mb-4"
            style={{
              fontSize: "clamp(34px, 4vw, 51px)",
              lineHeight: 1.1,
            }}
          >
            Join the ALVI One waitlist.
          </h2>

          <p className="mb-6 text-[15px] font-normal leading-[1.6] text-muted sm:text-[16px]">
            Leave your email and the team will reply about the waitlist. No payment is taken and no product reservation is promised.
          </p>

          {/* Interactive Symbiote Venom Button CTA */}
          <div className="relative w-full flex items-center justify-center -my-4">
            <VenomButton
              label="Join Waitlist"
              onClick={onOpenWaitlist}
              size={56}
              background="transparent"
              gooColor="#0B4F4A"
              textColor="#FFFFFF"
              font={{
                fontSize: "15px",
                fontWeight: 600,
                letterSpacing: "-0.01em",
              }}
              style={{
                width: "100%",
                maxWidth: "700px",
                height: "clamp(148px, 18vw, 210px)",
                minHeight: "148px",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
