"use client";

import React from "react";

export function EcosystemSection() {
  const cards = [
    {
      badge: "WEARABLE CONCEPT",
      title: "CareWatch Telemetry Link",
      desc: "The interface concept explores how a future paired wearable might display heart-rate, temperature, and movement data. No real wearable is connected.",
      statNumber: "PPG",
      statUnit: "DESIGN",
      statLabel: "EXAMPLE · NO LIVE SENSORS",
    },
    {
      badge: "MEDICATION DESIGN",
      title: "Medication Schedule Concept",
      desc: "This app concept groups a medication schedule with example check-in states. It does not dispense medication, verify intake, or create clinical records.",
      statNumber: "DOSE",
      statUnit: "SCHEDULE",
      statLabel: "PROTOTYPE · NO CLINICAL RECORDS",
    },
    {
      badge: "ALERT CONCEPT",
      title: "CarePendant & Fall Guard",
      desc: "The prototype explores a caregiver alert and SOS screen. It does not detect falls, place calls, or contact emergency services.",
      statNumber: "SOS",
      statUnit: "FLOW",
      statLabel: "NOT CONNECTED TO EMERGENCY SERVICES",
    },
  ];

  return (
    <section
      id="ecosystem"
      className="w-full py-28 sm:py-36 bg-surface border-t border-divider"
      aria-label="Caregiver Ecosystem"
    >
      <div className="max-w-[1240px] mx-auto px-6 sm:px-12 md:px-16">
        {/* Section Header */}
        <div className="max-w-[720px] mb-16 sm:mb-20">
          <span className="text-[11px] font-mono tracking-widest text-brand-teal uppercase block mb-3">
            CAREGIVER ECOSYSTEM
          </span>
          <h2
            className="font-normal text-brand-deep tracking-[-0.01em] mb-4"
            style={{
              fontSize: "clamp(34px, 4vw, 51px)",
              lineHeight: 1.1,
            }}
          >
            Connected across generations.
          </h2>
          <p className="text-[15px] sm:text-[16px] text-muted leading-[1.5] font-normal">
            The project explores ways a future caregiver app could help families stay informed, while keeping people in control of when a camera is used.
          </p>
        </div>

        {/* 3 Large Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-[32px] p-8 border border-divider flex flex-col justify-between hover:shadow-lg transition-all duration-500"
            >
              <div>
                <span className="text-[10px] font-mono tracking-widest text-brand-teal uppercase block mb-4">
                  {card.badge}
                </span>
                <h3 className="text-[22px] font-light text-brand-deep mb-3 leading-snug">
                  {card.title}
                </h3>
                <p className="text-[14px] text-muted leading-[1.6] mb-8">
                  {card.desc}
                </p>
              </div>

              {/* Stat Highlight */}
              <div className="pt-6 border-t border-divider">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-[36px] font-light text-primary leading-none">
                    {card.statNumber}
                  </span>
                  <span className="text-[13px] font-mono text-numeral">
                    {card.statUnit}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-muted tracking-wide uppercase">
                  {card.statLabel}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
