import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { ClosingCta } from "@/components/site/ClosingCta";
import { PRODUCT_PAGES } from "@/content/product-data";
import heroApp from "@/assets/hero-app.jpg";

export const Route = createFileRoute("/product/")({
  head: () => ({
    meta: [
      { title: "Product overview — What Jarvis can do" },
      {
        name: "description",
        content:
          "Jarvis across desktop, mobile, CLI and API: voice and text control, autonomous multi-step tasks, memory, smart home, and multi-modal awareness.",
      },
      { property: "og:title", content: "Product overview — What Jarvis can do" },
      {
        property: "og:description",
        content: "Desktop, mobile, CLI and API — one assistant with one memory.",
      },
    ],
  }),
  component: ProductOverview,
});

const CAPABILITIES = [
  ["Natural voice & text control", "Speak or type, with full context retained across sessions."],
  ["Autonomous execution", "Give a goal; Jarvis plans the steps and acts on them."],
  ["Desktop command", "Opens apps, manages files, automates workflows."],
  ["Coding companion", "Reads, writes, debugs and runs code in a terminal or IDE."],
  ["Smart home control", "Lights, thermostat, locks and cameras."],
  ["Calendar, email & messaging", "Triage, drafting, scheduling and follow-ups."],
  ["Persistent memory", "Preferences and past conversations, editable at any time."],
  ["Multi-modal awareness", "Sees your screen, hears you, reads your documents."],
  ["Skill marketplace", "Extend Jarvis with reviewed, sandboxed skills."],
  ["Cross-device sync", "Windows, macOS, Linux, Android, iOS and web."],
  ["Local & offline processing", "On-device models with end-to-end encryption."],
  ["Enterprise controls", "SSO, admin console and audit logs."],
];

function ProductOverview() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Product"
        title="One assistant, everywhere you work"
        intro="Jarvis is the same planner, memory and voice on every surface — the desktop app, your phone, the terminal and the API."
      />

      <section className="container-page">
        <Reveal>
          <img
            src={heroApp}
            alt="The Jarvis desktop app with a conversation panel and a running task list"
            width={1600}
            height={1008}
            loading="lazy"
            className="w-full rounded-2xl border border-hairline"
          />
        </Reveal>
      </section>

      <section className="container-page py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCT_PAGES.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <Link
                to="/product/$slug"
                params={{ slug: p.slug }}
                className="hairline-card flex h-full flex-col p-6"
              >
                <h2 className="text-base font-semibold">{p.eyebrow}</h2>
                <p className="mt-2 flex-1 text-sm/6 text-ink-soft">{p.intro}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium">
                  Explore <ArrowRight className="size-3.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-page pb-16">
        <Reveal>
          <h2 className="text-2xl font-semibold sm:text-3xl">Everything Jarvis does</h2>
        </Reveal>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map(([title, body], i) => (
            <Reveal as="li" key={title} delay={(i % 3) * 0.04}>
              <div className="rounded-2xl border border-hairline bg-surface p-6">
                <h3 className="text-base font-semibold">{title}</h3>
                <p className="mt-2 text-sm/6 text-ink-soft">{body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      <ClosingCta />
    </SiteShell>
  );
}
