import type { Metadata } from "next";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Privacy Policy | ALVICARE",
  description: "How ALVICARE handles information submitted through its waitlist.",
};

export default function PrivacyPage() {
  return (
    <LegalPageShell
      eyebrow="ALVICARE · WAITLIST"
      title="Privacy Policy"
      summary="This notice explains what the ALVICARE website collects when you contact us through the waitlist, why we use it, and how to ask us to change or remove it. It does not describe the future caregiver app or robot as an operational service."
    >
      <section>
        <h2>Who handles your information</h2>
        <p>The waitlist is operated by AlviCare Team 43, a student project associated with the Informatics Institute of Technology and the University of Westminster. For waitlist privacy requests, contact the team at <a href="mailto:alvicarebot@gmail.com">alvicarebot@gmail.com</a>. The website does not collect health records or medication details.</p>
      </section>

      <section>
        <h2>What we collect and why</h2>
        <ul>
          <li>Your email address, which is required to handle and reply to a waitlist request.</li>
          <li>Your name, only if you choose to provide it.</li>
          <li>A request reference, the version of the Terms and Privacy Policy you accepted, and the server-recorded time of submission. This is used to identify the request and keep an audit of the two choices you made.</li>
          <li>Basic connection and security information may be processed by Cloudflare when it delivers and protects the website.</li>
        </ul>
        <p className="mt-3">We use these details only to receive and respond to your waitlist request, send a one-time acknowledgement, and handle a privacy or support request. We do not use this form for unrelated marketing, profiling, or automated decisions. There is no payment and joining the list does not reserve a product.</p>
      </section>

      <section>
        <h2>Your choice and legal basis</h2>
        <p>The form asks you to agree to the Terms and give a separate, affirmative privacy consent before its contact fields unlock. We rely on that consent to process your waitlist request and send the related acknowledgement. You can withdraw consent at any time by emailing us. Withdrawal does not undo processing already carried out, and we will remove your request from the active waitlist where we can.</p>
      </section>

      <section>
        <h2>Who receives the information</h2>
        <ul>
          <li>Cloudflare hosts and processes the website request through its Pages/Workers infrastructure.</li>
          <li>Resend sends the request to the ALVICARE team inbox at <a href="mailto:alvicarebot@gmail.com">alvicarebot@gmail.com</a> and, where delivery succeeds, sends the acknowledgement to you.</li>
          <li>Google provides the Gmail inbox used by the team to receive and reply to requests.</li>
        </ul>
        <p className="mt-3">The site does not save your contact details to browser storage or a waitlist database. A request is accepted only after the server has sent it to the team inbox. If email delivery is not configured or fails, the form reports an error instead of claiming that the request was received.</p>
      </section>

      <section>
        <h2>Where information is processed</h2>
        <p>Cloudflare operates a global network. Resend states that customer email content and delivery data are stored in the United States. Resend publishes a Data Processing Addendum with cross-border transfer provisions for UK and other covered transfers. Provider terms, locations, and safeguards can change; we will update this notice if our providers or configuration change. See <a href="https://resend.com/security/gdpr" target="_blank" rel="noreferrer">Resend’s data-location and GDPR information</a> and its <a href="https://resend.com/legal/dpa" target="_blank" rel="noreferrer">Data Processing Addendum</a>.</p>
      </section>

      <section>
        <h2>How long we keep it</h2>
        <p>The team keeps a request in its inbox while it is needed to administer the waitlist and answer you. Our target is to review and delete working inbox copies within 90 days after the waitlist closes, unless a longer period is required to resolve a specific dispute or comply with law. The inbox does not have an automatic expiry rule, so deletion is currently managed by the team; you can request earlier removal.</p>
        <p className="mt-3">Resend separately retains email content and delivery logs according to the account plan and its current terms. Its published information states 30 days for Free, Pro, and Scale plans, and says individual sent messages cannot be removed through an API. See its <a href="https://resend.com/security/gdpr" target="_blank" rel="noreferrer">current retention details</a>. We do not control the provider’s retention system.</p>
      </section>

      <section>
        <h2>Your requests and rights</h2>
        <p>Email <a href="mailto:alvicarebot@gmail.com?subject=Waitlist%20privacy%20request">alvicarebot@gmail.com</a> with the reference from your confirmation, if available. You may ask us to access, correct, or delete your information, or withdraw consent. Rights and complaint routes depend on which data-protection laws apply to you and the processing. Where UK GDPR applies, you may also complain to the <a href="https://ico.org.uk/make-a-complaint/data-protection-complaints/" target="_blank" rel="noreferrer">UK Information Commissioner’s Office</a>. We may ask for enough information to verify that a request is yours.</p>
      </section>

      <section>
        <h2>Cookies, analytics, and the prototype</h2>
        <p>This website does not intentionally use advertising or analytics cookies. Cloudflare may process technical request information for delivery and security. If you open the external Figma prototype, Figma’s own privacy terms apply to that service. The prototype images shown on this site are design samples, not live patient data.</p>
      </section>

      <section>
        <h2>Changes to this notice</h2>
        <p>We will change the version and effective date at the top of this page when the way we use waitlist information changes. We will not use the information for a new purpose without updating this notice and, where required, asking you first.</p>
      </section>
    </LegalPageShell>
  );
}
