import { createFileRoute } from "@tanstack/react-router";
import { KeyRound, LayoutDashboard, ScrollText, ShieldCheck, Headset, Server } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { ClosingCta } from "@/components/site/ClosingCta";
import { ContactForm } from "@/components/site/ContactForm";

export const Route = createFileRoute("/enterprise")({
  head: () => ({
    meta: [
      { title: "Jarvis Enterprise — SSO, audit logs and admin controls" },
      {
        name: "description",
        content:
          "Deploy Jarvis across your organisation with SSO and SCIM, an admin console, audit logging, regional or on-prem processing and dedicated support.",
      },
      { property: "og:title", content: "Jarvis Enterprise" },
      {
        property: "og:description",
        content: "SSO, admin console, audit logs, compliance and dedicated support.",
      },
    ],
  }),
  component: EnterprisePage,
});

const PILLARS = [
  { Icon: KeyRound, title: "SSO & SCIM", body: "SAML and OIDC with automated provisioning and de-provisioning." },
  { Icon: LayoutDashboard, title: "Admin console", body: "Seats, permissions, skill allow-lists, spend caps and usage in one view." },
  { Icon: ScrollText, title: "Audit logging", body: "Every action, approval and data access recorded and exportable to your SIEM." },
  { Icon: Server, title: "Regional & on-prem", body: "Pin processing to a region or run inference on your own hardware." },
  { Icon: ShieldCheck, title: "Data protection", body: "End-to-end encryption, no training on customer data, configurable retention." },
  { Icon: Headset, title: "Dedicated support", body: "Named contact, onboarding help and a 99.9% uptime commitment." },
];

const COMPLIANCE = ["SOC 2 Type II", "ISO 27001", "GDPR", "HIPAA ready", "CCPA"];

function EnterprisePage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Enterprise"
        title="Autonomy your security team can sign off"
        intro="The same assistant your people already want, with the identity, logging and residency controls your organisation requires."
      />

      <section className="container-page pb-8">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map(({ Icon, title, body }, i) => (
            <Reveal as="li" key={title} delay={(i % 3) * 0.05}>
              <div className="h-full rounded-2xl border border-hairline bg-surface p-6">
                <Icon className="size-5 text-ink" aria-hidden="true" />
                <h2 className="mt-3 text-base font-semibold">{title}</h2>
                <p className="mt-2 text-sm/6 text-ink-soft">{body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="container-page py-10">
        <Reveal className="rounded-2xl bg-muted p-8">
          <p className="eyebrow">Compliance</p>
          <ul className="mt-4 flex flex-wrap gap-3">
            {/* PLACEHOLDER: swap text badges for the certified compliance marks once issued. */}
            {COMPLIANCE.map((c) => (
              <li
                key={c}
                className="rounded-full border border-hairline bg-surface px-4 py-1.5 text-sm"
              >
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="container-page py-10">
        <div className="max-w-3xl">
          <Reveal>
            <ContactForm heading="Talk to our enterprise team" />
          </Reveal>
        </div>
      </section>

      <ClosingCta />
    </SiteShell>
  );
}
