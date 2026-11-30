import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Terms of Use | ALVICARE",
  description: "Terms for using the ALVICARE website and submitting a waitlist request.",
};

export default function TermsPage() {
  return (
    <LegalPageShell
      eyebrow="ALVICARE · WEBSITE"
      title="Terms of Use"
      summary="These terms cover this project website, the design prototype preview, and the optional waitlist form. Please read them before sending a request."
    >
      <section>
        <h2>About this website</h2>
        <p>ALVICARE is a student project by Team 43 associated with the Informatics Institute of Technology and the University of Westminster. The website describes a developing home-care companion robot and caregiver app. It is provided to explain the project and its prototype, not to provide an operational care service.</p>
      </section>

      <section>
        <h2>Prototype and care information</h2>
        <p>Caregiver-app screens and linked Figma material are design prototypes. They may use example content and do not connect to a real patient, robot, health record, or emergency service. The robot and app are not currently a substitute for medical advice, a clinician, a caregiver, or emergency services. Do not rely on this website or prototype to manage a dose, diagnose a condition, monitor a person, or request emergency help. Contact the appropriate clinician or local emergency service for real care needs.</p>
      </section>

      <section>
        <h2>Waitlist requests</h2>
        <p>Submitting the waitlist form is an expression of interest only. It is not a purchase, contract, deposit, product order, or guaranteed reservation. No payment is requested. A team member may reply to the email address you provide about that request. You can withdraw or ask us to delete the request by contacting <a href="mailto:alvicarebot@gmail.com">alvicarebot@gmail.com</a>.</p>
      </section>

      <section>
        <h2>How you may use the site</h2>
        <p>Please provide accurate contact information, submit only your own information or information you are authorized to provide, and do not attempt to disrupt, probe, or misuse the website or its form. You must be at least 18 to submit a waitlist request.</p>
      </section>

      <section>
        <h2>Availability and accuracy</h2>
        <p>The project is under development. Features, performance, timing, pricing, availability, and plans may change; statements about planned capabilities are not promises that a finished product or service will be available. We try to keep the site accurate, but prototype material may be incomplete or out of date.</p>
      </section>

      <section>
        <h2>Content and external services</h2>
        <p>Project materials and branding are presented by the Team 43 project. You may view and share links to the public site, but may not misrepresent the project or copy its materials for commercial use without permission. External services, including Figma, have their own terms and privacy notices; we do not control them.</p>
      </section>

      <section>
        <h2>Changes and contact</h2>
        <p>We may update these terms as the project changes. The current version and effective date appear at the top of this page. Questions can be sent to <a href="mailto:alvicarebot@gmail.com">alvicarebot@gmail.com</a>.</p>
      </section>
    </LegalPageShell>
  );
}
