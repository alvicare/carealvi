"use client";

import React from "react";

export function TechSpecsSection() {
  const specs = [
    {
      category: "PHYSICAL & CHASSIS",
      items: [
        { label: "Dimensions", value: "890mm (H) × 494mm (W) × 474mm (D)" },
        { label: "Weight", value: "14.2 kg (with full water caddy)" },
        { label: "Materials", value: "6061 Brushed Aluminium, Slate-Grey Accents, Antimicrobial Coating" },
        { label: "Acoustics", value: "Under 28 dBA at 1 meter during normal transit" },
      ],
    },
    {
      category: "AUTONOMOUS NAVIGATION",
      items: [
        { label: "Spatial Sensing", value: "4x Solid-State Time-of-Flight (VL53L1X) Array + 30mm Cliff Drop Sensor" },
        { label: "Vision", value: "1080p 30fps Spatial Camera + Ephemeral YOLOv8 Pose Estimation" },
        { label: "Safe Speed", value: "Nominal Cruising at 0.3 m/s (Capped at 0.5 m/s Max Safety Ceiling)" },
        { label: "Mobility", value: "2WD Differential Geared Motors + BTS7960 43A Driver & 500ms Watchdog Braking" },
      ],
    },
    {
      category: "MEDICATION & HYDRATION",
      items: [
        { label: "Carousel Capacity", value: "5-Cylinder Hermetic Moisture-Proof Canisters" },
        { label: "Pill Compatibility", value: "Standard tablets & capsules (0.2mg to 500mg)" },
        { label: "Verification Engine", value: "MLX90614 Contactless Palm Thermopile (32–37.5°C) + IR Break-Beam Sensor" },
        { label: "Hydration Caddy", value: "750ml Food-Grade BPA-Free Tritan Bottle with Spring Lock" },
      ],
    },
    {
      category: "COMPANION WEARABLES",
      items: [
        { label: "ALVI CareWatch", value: "Curved Sapphire, Ceramic Back, 4x Emerald PPG, MLX Skin Thermistor" },
        { label: "ALVI CarePendant", value: "Sub-Second SOS Tactile Beacon, Slate-Blue Braided Cord, IP68 Waterproof" },
        { label: "Wireless Protocol", value: "Bluetooth 5.3 Low Energy (15m indoor range, 20-day standby)" },
        { label: "Ecosystem Compatibility", value: "Native ALVICARE Engine + Apple Watch (CoreMotion) & Wear OS" },
      ],
    },
    {
      category: "COMPUTE & ARCHITECTURE",
      items: [
        { label: "Core Processing", value: "Tier 1: ESP32-S3 (FreeRTOS) + Tier 2: Raspberry Pi 4 Model B (4GB / 8GB)" },
        { label: "Display & Audio", value: "7-inch IPS Capacitive Touchscreen (1024×600) + Dual Beamforming Mics & 5W Speaker" },
        { label: "Emergency Escalation", value: "Proposed caregiver alert and emergency contact flow; not connected to emergency services" },
        { label: "BOM & Affordability", value: "LKR 110,950 core hardware BOM vs. $2,000+ imported commercial units" },
      ],
    },
    {
      category: "CARE APP & PRIVACY DESIGN",
      items: [
        { label: "Caregiver app", value: "Design prototype with example home, medication schedule, camera, and alert screens" },
        { label: "Camera concept", value: "Prototype shows an explicit 'Watching' cue when a live camera view is active" },
        { label: "Video privacy goal", value: "No always-on camera monitoring; video is intended to be user-initiated" },
        { label: "Waitlist privacy", value: "Separate Terms and Privacy choices are required; read the current Privacy Policy before submitting" },
      ],
    },
  ];

  return (
    <section
      id="specifications"
      className="w-full py-28 sm:py-36 bg-white border-t border-divider"
      aria-label="Technical Specifications"
    >
      <div className="max-w-[1240px] mx-auto px-6 sm:px-12 md:px-16">
        {/* Section Header */}
        <div className="max-w-[720px] mb-16 sm:mb-20">
          <span className="text-[11px] font-mono tracking-widest text-brand-teal uppercase block mb-3">
            SPECIFICATION MATRIX
          </span>
          <h2
            className="font-normal text-brand-deep tracking-[-0.01em] mb-4"
            style={{
              fontSize: "clamp(34px, 4vw, 51px)",
              lineHeight: 1.1,
            }}
          >
            Technical specifications.
          </h2>
          <p className="text-[15px] sm:text-[16px] text-muted leading-[1.5] font-normal">
            Team 43 concept specifications. The robot and caregiver app shown here are project prototypes, not a certified or operational care service.
          </p>
        </div>

        {/* Minimal Spec Rows */}
        <div className="space-y-12">
          {specs.map((section) => (
            <div key={section.category} className="border-t border-divider pt-6">
              <span className="text-[11px] font-mono tracking-wider text-brand-teal font-medium uppercase block mb-6">
                {section.category}
              </span>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                {section.items.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col sm:flex-row sm:items-baseline justify-between py-2 border-b border-divider/60 gap-1 text-[13px]"
                  >
                    <span className="text-muted font-normal sm:w-1/3">
                      {item.label}
                    </span>
                    <span className="text-primary font-medium sm:w-2/3 sm:text-right">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
