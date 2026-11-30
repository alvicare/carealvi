"use client";

import React from "react";

export function DailyRhythmSection() {
  const steps = [
    {
      time: "07:30",
      period: "MORNING",
      title: "Gentle Morning Routine",
      desc: "In this concept scenario, the robot would bring a scheduled dose and water to the breakfast table. The prototype does not dispense medication or measure a person.",
    },
    {
      time: "13:00",
      period: "AFTERNOON",
      title: "3-Step Dose Verification",
      desc: "The proposed workflow explores hand detection, a drop sensor, and an optional intake-confirmation step. These are development targets, not verified clinical functions.",
    },
    {
      time: "18:30",
      period: "EVENING",
      title: "Family Call Concept",
      desc: "The caregiver app prototype explores an on-demand family call. The screen shown on this site is a sample and does not connect to a camera or person.",
    },
    {
      time: "23:00",
      period: "NIGHT",
      title: "Caregiver Alert Concept",
      desc: "The concept includes an alert flow for a caregiver to review. There is no continuous monitoring, fall detection, or automatic emergency call in this prototype.",
    },
  ];

  return (
    <section
      id="daily-rhythm"
      className="w-full py-28 sm:py-36 bg-white border-t border-divider"
      aria-label="24-Hour Daily Rhythm"
    >
      <div className="max-w-[1240px] mx-auto px-6 sm:px-12 md:px-16">
        {/* Section Header */}
        <div className="max-w-[720px] mb-16 sm:mb-20">
          <span className="text-[11px] font-mono tracking-widest text-brand-teal uppercase block mb-3">
            POSSIBLE FUTURE FLOW
          </span>
          <h2
            className="font-normal text-brand-deep tracking-[-0.01em] mb-4"
            style={{
              fontSize: "clamp(34px, 4vw, 51px)",
              lineHeight: 1.1,
            }}
          >
            A day in the concept.
          </h2>
          <p className="text-[15px] sm:text-[16px] text-muted leading-[1.5] font-normal">
            A storyboard of how a future system might fit into a day. The robot and caregiver app are student project prototypes, not an operational care service.
          </p>
        </div>

        {/* 4 Column Timeline Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div
              key={step.time}
              className="pt-6 border-t border-divider flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between mb-3">
                  <span className="text-[32px] sm:text-[36px] font-light text-numeral tracking-tight">
                    {step.time}
                  </span>
                  <span className="text-[10px] font-mono tracking-wider text-brand-teal uppercase bg-surface px-2.5 py-0.5 rounded-full">
                    {step.period}
                  </span>
                </div>
                <h3 className="text-[19px] font-light text-brand-deep mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="text-[14px] text-muted leading-[1.6]">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
