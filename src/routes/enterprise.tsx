import { createFileRoute } from "@tanstack/react-router";
import { KeyRound, LayoutDashboard, ScrollText, ShieldCheck, Headset, Server } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { ClosingCta } from "@/components/site/ClosingCta";
import { ContactForm } from "@/components/site/ContactForm";
import { PRODUCT_SCREENSHOTS } from "@/content/product-gallery";

export const Route = createFileRoute("/enterprise")({
  head: () => ({
    meta: [
      { title: "Jarvis for teams — Risk controls and audit logs" },
      {
        name: "description",
        content:
          "Run Jarvis with clear risk tiers, approval controls, local model fallback and a visible execution audit trail.",
      },
      { property: "og:title", content: "Jarvis Enterprise" },
      {
        property: "og:description",
        content: "Risk tiers, approval controls, local processing and a visible execution audit trail.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EnterprisePage,
});

const PILLARS = [
  { Icon: KeyRound, title: "Four risk tiers", body: "T0 read-only tasks through T3 destructive actions, with explicit approval where risk increases." },
  { Icon: LayoutDashboard, title: "Live control center", body: "Computer telemetry, active AI routing and autonomy settings remain visible in one view." },
  { Icon: ScrollText, title: "Audit logging", body: "Tool activity, outcome and assigned safety tier are preserved in a readable execution trail." },
  { Icon: Server, title: "Cloud and local routing", body: "Use Gemini in the cloud with a configured local Ollama fallback." },
  { Icon: ShieldCheck, title: "Controlled autonomy", body: "Direct Autonomous Mode stays governed by the same tiered action policy and audit trail." },
  { Icon: Headset, title: "Deployment support", body: "Contact the Jarvis developer directly for deployment and environment guidance." },
];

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
        <Reveal>
          <img
            src={PRODUCT_SCREENSHOTS[4]?.image}
            alt={PRODUCT_SCREENSHOTS[4]?.alt ?? "Jarvis execution audit logs"}
            width={1222}
            height={768}
            loading="lazy"
            className="w-full rounded-2xl border border-hairline"
          />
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
