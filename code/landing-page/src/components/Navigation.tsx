"use client";

import React, { useState } from "react";
import { AlviCareLogo } from "./origami-logo";

interface NavigationProps {
  onOpenWaitlist: () => void;
  onOpenVideo?: () => void;
  activeSegment: "home-care" | "caregiver-app";
  onSegmentChange: (segment: "home-care" | "caregiver-app") => void;
}

export function Navigation({
  onOpenWaitlist,
  onOpenVideo,
  activeSegment,
  onSegmentChange,
}: NavigationProps) {
  const [langOpen, setLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState("EN");

  return (
    <header className="fixed left-0 top-0 z-50 flex h-[76px] w-full items-center justify-between px-4 pointer-events-none transition-all duration-300 sm:h-[90px] sm:px-10 md:px-14">
      {/* LEFT: Official AlviCare Logo + Brand Wordmark + Language Selector */}
      <div className="flex items-center gap-4 pointer-events-auto">
        <a
          href="#"
          className="flex items-center gap-2.5 group transition-opacity hover:opacity-85"
          aria-label="ALVICARE Home"
        >
          <AlviCareLogo className="w-7 h-7 rounded-lg shadow-[0_2px_8px_rgba(15,118,110,0.22)] transition-transform duration-500 group-hover:scale-105" />
          <span className="font-semibold text-[15px] tracking-tight text-primary">ALVICARE</span>
        </a>

        {/* Minimal Language Selector */}
        <div className="relative">
          <button
            onClick={() => setLangOpen(!langOpen)}
            className="text-[13px] text-muted hover:text-primary font-normal tracking-tight flex items-center gap-1 transition-colors px-1 py-1 rounded-md focus:outline-none focus:ring-1 focus:ring-numeral"
            aria-label="Select Language"
            aria-expanded={langOpen}
          >
            <span>{selectedLang}</span>
            <span className="text-[10px] text-numeral mt-[1px]">⌄</span>
          </button>

          {langOpen && (
            <div className="absolute top-8 left-0 w-24 py-1.5 bg-white/95 backdrop-blur-xl border border-divider rounded-xl shadow-lg z-50 flex flex-col">
              {["EN", "SIN", "TA"].map((lang) => (
                <button
                  key={lang}
                  onClick={() => {
                    setSelectedLang(lang);
                    setLangOpen(false);
                  }}
                  className={`px-3 py-1 text-[12px] text-left transition-colors ${
                    selectedLang === lang
                      ? "text-primary font-medium bg-surface"
                      : "text-muted hover:text-primary hover:bg-surface"
                  }`}
                >
                  {lang === "EN" ? "English" : lang === "SIN" ? "සිංහල" : "தமிழ்"}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* CENTRE: Frosted Glass Segmented Pill */}
      <div className="hidden sm:flex items-center pointer-events-auto">
        <nav
          className="flex items-center p-[4px] rounded-[100px] border border-[rgba(222,222,222,0.6)] shadow-[0_2px_12px_rgba(0,0,0,0.03)]"
          style={{
            backgroundColor: "rgba(234, 241, 239, 0.82)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
          }}
          aria-label="Primary Navigation Segments"
        >
          <button
            onClick={() => onSegmentChange("home-care")}
            className={`px-4 py-1.5 rounded-[100px] text-[13px] font-normal transition-all duration-300 ${
              activeSegment === "home-care"
                ? "bg-white text-primary shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
                : "text-muted hover:text-primary"
            }`}
          >
            Home Care
          </button>
          <button
            onClick={() => onSegmentChange("caregiver-app")}
            className={`px-4 py-1.5 rounded-[100px] text-[13px] font-normal transition-all duration-300 ${
              activeSegment === "caregiver-app"
                ? "bg-white text-primary shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
                : "text-muted hover:text-primary"
            }`}
          >
            Caregiver App
          </button>
        </nav>
      </div>

      {/* RIGHT: Watch Film + Waitlist CTA */}
      <div className="flex items-center gap-2.5 sm:gap-3.5 pointer-events-auto">
        <button
          onClick={() => onSegmentChange("caregiver-app")}
          className="inline-flex h-10 items-center rounded-full border border-divider bg-white/80 px-3 text-[12px] font-medium text-primary backdrop-blur-md transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal sm:hidden"
        >
          App
        </button>
        {onOpenVideo && (
          <button
            onClick={onOpenVideo}
            className="hidden md:inline-flex items-center gap-1.5 h-[32px] px-3.5 rounded-[100px] border border-divider bg-white/80 hover:bg-white text-primary text-[13px] font-normal tracking-tight transition-all duration-200 backdrop-blur-md"
            aria-label="Watch ALVI One Launch Film"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-teal animate-pulse" />
            Watch Film (41s)
          </button>
        )}
        <button
          onClick={onOpenWaitlist}
          className="h-10 rounded-[100px] bg-brand-teal px-3 text-[12px] font-medium tracking-tight text-white shadow-[0_2px_8px_rgba(15,118,110,0.25)] transition-all duration-300 hover:bg-brand-deep active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal sm:h-[32px] sm:px-4 sm:text-[13px]"
        >
          Join Waitlist
        </button>
      </div>
    </header>
  );
}
