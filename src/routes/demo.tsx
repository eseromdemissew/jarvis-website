import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { ContactForm } from "@/components/site/ContactForm";

export const Route = createFileRoute("/demo")({
  head: () => ({
    meta: [
      { title: "Get a demo — See Jarvis run a real workflow" },
      {
        name: "description",
        content:
          "Book a 30-minute walkthrough of Jarvis: autonomous task execution, memory, integrations and the admin controls behind them.",
      },
      { property: "og:title", content: "Get a demo of Jarvis" },
      { property: "og:description", content: "A 30-minute walkthrough with our team." },
    ],
  }),
  component: DemoPage,
});

function DemoPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Get a demo"
        title="See Jarvis run a workflow of yours"
        intro="Tell us what eats your week. We'll show Jarvis doing it end to end in about 30 minutes."
      />
      <section className="container-page pb-24">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <ContactForm heading="Request a demo" />
          </Reveal>
          <Reveal delay={0.05}>
            <div className="rounded-2xl border border-hairline bg-surface p-6">
              <h2 className="text-base font-semibold">What to expect</h2>
              <ul className="mt-4 space-y-3 text-sm/6 text-ink-soft">
                <li>A live run of one of your own recurring workflows.</li>
                <li>How memory, approvals and audit logging work in practice.</li>
                <li>Deployment options: cloud, regional or on your own hardware.</li>
                <li>Pricing and a rollout plan for your team or household.</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}
