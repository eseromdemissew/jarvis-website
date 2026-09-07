import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { LegalBody, type LegalSection } from "@/components/site/LegalBody";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of service — Jarvis" },
      {
        name: "description",
        content:
          "The agreement covering your use of Jarvis: accounts, acceptable use, subscriptions, autonomy limits and liability.",
      },
      { property: "og:title", content: "Terms of service — Jarvis" },
      {
        property: "og:description",
        content: "The agreement covering your use of the Jarvis assistant.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TermsPage,
});

const SECTIONS: LegalSection[] = [
  {
    title: "Your account",
    paragraphs: [
      "You need an account to use Jarvis, and you are responsible for keeping your credentials safe and for the activity carried out under your account.",
      "You must be at least 16, or the age of digital consent where you live, whichever is higher.",
    ],
  },
  {
    title: "Acceptable use",
    paragraphs: [
      "Do not use Jarvis to break the law, harm people, generate abusive or deceptive content, attack systems, or bypass safety and rate limits.",
      "You keep ownership of the content you bring. You give us the limited permission needed to process it so the assistant can do what you ask.",
    ],
  },
  {
    title: "Autonomy and approvals",
    paragraphs: [
      "Jarvis can act on your behalf inside the boundaries you set. Actions that spend money, send messages outside your workspace, or change device settings ask for approval unless you explicitly allow them.",
      "You remain responsible for the outcomes of actions you approve.",
    ],
  },
  {
    title: "Plans, billing and cancellation",
    paragraphs: [
      "Paid plans renew automatically for the period you chose until cancelled. Cancel any time and access continues until the end of the current period. Fees already paid are non-refundable except where the law requires otherwise.",
    ],
  },
  {
    title: "Availability",
    paragraphs: [
      "We work hard to keep Jarvis running and publish incidents on the status page, but the service is provided as is without guarantees of uninterrupted availability.",
    ],
  },
  {
    title: "Liability",
    paragraphs: [
      "To the extent permitted by law, our total liability is limited to the amount you paid in the twelve months before the claim. We are not liable for indirect or consequential loss.",
    ],
  },
  {
    title: "Changes and contact",
    paragraphs: [
      "We will give notice before material changes take effect. Questions: legal@jarvis.example. Placeholder contact details — replace with your real company entity and address before launch.",
    ],
  },
];

function TermsPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Legal"
        title="Terms of service"
        intro="The rules for using Jarvis, written as plainly as we can manage."
      >
        <p className="text-xs text-muted-foreground">Last updated 1 September 2026</p>
      </PageHeader>
      <Reveal>
        <LegalBody sections={SECTIONS} />
      </Reveal>
    </SiteShell>
  );
}
