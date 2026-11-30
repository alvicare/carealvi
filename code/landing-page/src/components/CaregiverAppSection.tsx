"use client";

import React, { useEffect, useRef, useState } from "react";

const PROTOTYPE_URL = "https://figma.com/proto/j5njEHLcRjbNR1zCMLDmwm/AlviCare";

const APP_STEPS = [
  {
    title: "A clear home overview",
    label: "HOME",
    image: "/caregiver-screens/screen-2.png",
    alt: "Caregiver app prototype showing a home overview with robot status and today's care information",
    description: "A family caregiver can scan the example home screen for robot status, the next dose, and a quick route to call or locate the robot.",
  },
  {
    title: "Medicine, organized by dose",
    label: "SCHEDULE",
    image: "/caregiver-screens/screen-3.png",
    alt: "Caregiver app prototype showing a five-cartridge medication schedule",
    description: "The schedule prototype groups medicines by cartridge and dose time, with a place to review or edit each entry.",
  },
  {
    title: "A call with a visible privacy cue",
    label: "LIVE CAMERA",
    image: "/caregiver-screens/screen-6.png",
    alt: "Caregiver app prototype showing a live camera screen and call controls",
    description: "The prototype makes the live camera state and call controls explicit. It is a design sample and does not connect to a real camera.",
  },
  {
    title: "A response the family can understand",
    label: "FALL ALERT",
    image: "/caregiver-screens/screen-7.png",
    alt: "Caregiver app prototype showing a fall alert with handling and contact actions",
    description: "An example alert presents the event and response options together, including the caregiver hand-off action and emergency contact controls.",
  },
];

export function CaregiverAppSection() {
  const stepRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const index = Number((visible.target as HTMLElement).dataset.stepIndex);
        if (Number.isInteger(index)) setActiveStep(index);
      },
      { rootMargin: "-38% 0px -38% 0px", threshold: [0, 0.15, 0.35, 0.6] }
    );

    stepRefs.current.forEach((step) => step && observer.observe(step));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="caregiver-app"
      className="w-full overflow-clip border-t border-divider bg-white py-20 sm:py-28 lg:py-32"
      aria-labelledby="caregiver-app-title"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10 md:px-14">
        <header className="mb-10 flex flex-col gap-6 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[.18em] text-brand-teal">CAREGIVER APP · PROTOTYPE WALKTHROUGH</p>
            <h2 id="caregiver-app-title" className="font-heading text-[clamp(32px,5vw,54px)] font-medium leading-[1.05] tracking-[-.04em] text-brand-deep">A calmer view of care.</h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-muted sm:text-base sm:leading-7">Scroll through the Team 43 caregiver app prototype—from a quick home check to the actions families may need in the moment.</p>
          </div>
          <a
            href={PROTOTYPE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 w-fit items-center justify-center rounded-full border border-brand-teal px-5 text-sm font-medium text-brand-teal transition hover:bg-brand-teal hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal"
          >
            Open the interactive prototype <span aria-hidden="true" className="ml-2">↗</span>
          </a>
        </header>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(280px,.82fr)_minmax(0,1.18fr)] lg:gap-16">
          <div className="sticky top-[78px] z-10 flex h-[34svh] min-h-[238px] max-h-[380px] items-center justify-center rounded-[24px] border border-divider bg-surface/90 p-3 shadow-[0_16px_48px_rgba(8,59,55,.08)] backdrop-blur-xl sm:h-[40svh] sm:max-h-[430px] lg:top-24 lg:h-[calc(100svh-8rem)] lg:max-h-[660px] lg:rounded-[30px] lg:p-6">
            <div className="relative flex h-full w-full items-center justify-center">
              <span className="absolute left-2 top-2 rounded-full border border-divider bg-white/90 px-3 py-1 font-mono text-[9px] tracking-[.13em] text-brand-teal sm:left-3 sm:top-3 sm:text-[10px]">{APP_STEPS[activeStep].label}</span>
              <img
                key={APP_STEPS[activeStep].image}
                src={APP_STEPS[activeStep].image}
                alt={APP_STEPS[activeStep].alt}
                className="h-full max-h-full w-auto max-w-full animate-fade-in-side rounded-[10px] object-contain shadow-[0_10px_30px_rgba(0,0,0,.08)] sm:rounded-[14px]"
              />
              <span className="absolute bottom-2 right-2 rounded-full bg-brand-dark/90 px-2.5 py-1 font-mono text-[9px] text-white sm:bottom-3 sm:right-3 sm:text-[10px]">{String(activeStep + 1).padStart(2, "0")} / 04</span>
            </div>
          </div>

          <div className="space-y-[12svh] pb-[8svh] pt-10 lg:space-y-[16svh] lg:pt-[12svh]">
            {APP_STEPS.map((step, index) => (
              <article
                key={step.label}
                ref={(element) => { stepRefs.current[index] = element; }}
                data-step-index={index}
                aria-current={activeStep === index ? "step" : undefined}
                className={`min-h-[34svh] max-w-xl rounded-2xl p-4 transition-[opacity,transform,background-color] duration-500 sm:min-h-[38svh] sm:p-6 lg:min-h-[46svh] ${activeStep === index ? "translate-y-0 bg-brand-pale/70 opacity-100" : "translate-y-2 bg-transparent opacity-65"}`}
              >
                <p className="mb-3 font-mono text-[10px] tracking-[.16em] text-brand-teal">{String(index + 1).padStart(2, "0")} · {step.label}</p>
                <h3 className="font-heading text-[clamp(24px,3.2vw,36px)] font-medium leading-tight tracking-[-.035em] text-brand-deep">{step.title}</h3>
                <p className="mt-4 max-w-lg text-sm leading-6 text-muted sm:text-base sm:leading-7">{step.description}</p>
              </article>
            ))}
          </div>
        </div>

        <p className="mt-6 rounded-xl border border-divider bg-surface px-4 py-3 text-xs leading-5 text-muted sm:mt-2 sm:ml-[calc(41%-1rem)] sm:max-w-xl">
          Prototype preview only. These screens use sample interface content and are not connected to a person, robot, health record, or emergency service.
        </p>
      </div>
    </section>
  );
}
