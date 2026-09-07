import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { LegalBody, type LegalSection } from "@/components/site/LegalBody";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy policy — Jarvis" },
      {
        name: "description",
        content:
          "How Jarvis collects, uses, stores and protects your data, including memory, device access and your rights over your information.",
      },
      { property: "og:title", content: "Privacy policy — Jarvis" },
      {
        property: "og:description",
        content: "How Jarvis handles your data, memory and device access.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPage,
});

const SECTIONS: LegalSection[] = [
  {
    title: "What we collect",
    paragraphs: [
      "Account details you give us (name, email, workspace), the content you ask Jarvis to work with, and technical logs such as device type, app version and error reports.",
      "Jarvis memory stores the facts and preferences you explicitly save or that you allow Jarvis to remember from your conversations. You can view, edit or delete any memory at any time.",
    ],
  },
  {
    title: "How we use it",
    paragraphs: [
      "To run the assistant: answering requests, carrying out tasks you approve, and keeping your memory and routines in sync across devices.",
      "To keep the service safe and reliable — abuse prevention, debugging and capacity planning.",
      "To contact you about your account, security notices, and the emails you opted into such as the welcome guide and release notes.",
    ],
  },
  {
    title: "Model training",
    paragraphs: [
      "Your content is not used to train foundation models by default. If we ever offer an opt-in programme, it will be off unless you switch it on.",
    ],
  },
  {
    title: "Sharing",
    paragraphs: [
      "We share data with service providers that host and run Jarvis under contract, and when the law requires it. We do not sell personal information.",
    ],
  },
  {
    title: "Retention and deletion",
    paragraphs: [
      "Conversations and memory stay until you delete them or close your account. Deleting an account removes personal data from live systems within 30 days and from backups within 90 days.",
    ],
  },
  {
    title: "Your rights",
    paragraphs: [
      "You can request access, correction, export or deletion of your data, and object to certain processing. Write to privacy@jarvis.example and we will respond within 30 days.",
    ],
  },
  {
    title: "Contact",
    paragraphs: [
      "Questions about this policy: privacy@jarvis.example. Placeholder contact details — replace with your real company address and data protection contact before launch.",
    ],
  },
];

function PrivacyPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Legal"
        title="Privacy policy"
        intro="Plain-language summary of what Jarvis collects, why, and the control you keep over it."
      >
        <p className="text-xs text-muted-foreground">Last updated 1 September 2026</p>
      </PageHeader>
      <Reveal>
        <LegalBody sections={SECTIONS} />
      </Reveal>
    </SiteShell>
  );
}
