import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import {
  ArrowRight,
  Activity, Mic, Terminal, ShieldCheck, Workflow, Search, Settings, MessageSquare,
} from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Reveal } from "@/components/site/Reveal";
import { ClosingCta } from "@/components/site/ClosingCta";
import { Button } from "@/components/ui/button";
import { PRODUCT_SCREENSHOTS } from "@/content/product-gallery";
import { USE_CASES, OTHER_USES } from "@/content/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jarvis — Your AI desktop assistant" },
      {
        name: "description",
        content:
          "Explore Jarvis Voice Core, Chat Terminal, system telemetry, PowerShell and Python, workflows, Universal Recall and audited risk controls.",
      },
      { property: "og:title", content: "Jarvis — Your AI desktop assistant" },
      {
        property: "og:description",
        content:
          "Voice, chat, local commands, workflows and a visible execution trail in one desktop assistant.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: PRODUCT_SCREENSHOTS[0]?.image ?? "" },
      { name: "twitter:image", content: PRODUCT_SCREENSHOTS[0]?.image ?? "" },
    ],
  }),
  component: HomePage,
});

const CATEGORY_ICONS = [
  { label: "Voice Core", Icon: Mic }, { label: "Chat Terminal", Icon: MessageSquare },
  { label: "Control Center", Icon: Activity }, { label: "Mission Control", Icon: Terminal },
  { label: "Audit Logs", Icon: ShieldCheck }, { label: "Workflows", Icon: Workflow },
  { label: "Universal Recall", Icon: Search }, { label: "Settings", Icon: Settings },
];

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section className="container-page pt-20 pb-10 text-center sm:pt-28">
      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-3xl text-4xl font-semibold sm:text-6xl"
      >
        Jarvis, your
        <br />
        AI desktop assistant
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.08 }}
        className="mx-auto mt-5 max-w-xl text-base/7 text-ink-soft"
      >
        Speak or type. Monitor your computer, run local commands, build repeatable workflows
        and inspect the actions Jarvis takes.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.16 }}
        className="mt-8 flex flex-wrap items-center justify-center gap-3"
      >
        <Button asChild size="lg">
          <Link to="/try">Try Jarvis</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link to="/demo">Talk to Jarvis</Link>
        </Button>
      </motion.div>

      <div ref={ref} className="mt-16">
        <motion.div style={{ y }} className="overflow-hidden rounded-2xl border border-hairline bg-surface shadow-lift">
          <img
            src={PRODUCT_SCREENSHOTS[0]?.image}
            alt="Jarvis Voice Core desktop interface with live voice controls and operational telemetry"
            width={1222}
            height={768}
            className="w-full"
          />
        </motion.div>
      </div>
    </section>
  );
}

function TrustStrip() {
  return <section className="container-page py-14"><Reveal className="text-center">
    <p className="eyebrow">One desktop workspace</p>
    <ul className="mt-6 flex flex-wrap justify-center gap-x-10 gap-y-4">
      {["Voice & chat", "System telemetry", "Local commands", "T0–T3 risk controls"].map(label => <li key={label} className="text-sm font-semibold text-ink-soft">{label}</li>)}
    </ul>
    <Link to="/product" className="mt-6 inline-flex items-center gap-1 text-sm font-medium hover:underline">Explore the Jarvis interface <ArrowRight className="size-3.5" /></Link>
  </Reveal></section>;
}

function UseCases() {
  const [featured, ...rest] = USE_CASES;
  const [second, third] = rest;
  if (!featured || !second || !third) return null;
  return (
    <section className="container-page py-20">
      <Reveal>
        <p className="eyebrow">Use cases</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-semibold sm:text-4xl">
          Your computer, under clear control
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <article className="hairline-card h-full overflow-hidden">
            <img
              src={PRODUCT_SCREENSHOTS[2]?.image}
              alt="Jarvis Control Center with live computer telemetry and AI routing"
              width={1222}
              height={768}
              loading="lazy"
              className="w-full border-b border-hairline"
            />
            <div className="p-7">
              <h3 className="text-xl font-semibold">{featured.title}</h3>
              <p className="mt-2 max-w-xl text-sm/6 text-ink-soft">{featured.body}</p>
              <ul className="mt-4 space-y-1.5 text-sm text-ink-soft">
                {featured.bullets?.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span aria-hidden="true">·</span>
                    {b}
                  </li>
                ))}
              </ul>
              <Link
                to="/product/$slug"
                params={{ slug: "desktop" }}
                className="mt-5 inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline"
              >
                Learn more <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </article>
        </Reveal>

        <div className="grid gap-5">
          <Reveal delay={0.05}>
            <article className="hairline-card h-full overflow-hidden">
              <img
                src={PRODUCT_SCREENSHOTS[1]?.image}
                alt="Jarvis Chat Terminal showing a live conversation"
                width={1222}
                height={768}
                loading="lazy"
                className="w-full border-b border-hairline"
              />
              <div className="p-6">
                <h3 className="text-lg font-semibold">{second.title}</h3>
                <p className="mt-2 text-sm/6 text-ink-soft">{second.body}</p>
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.1}>
            <article className="hairline-card h-full p-6">
              <h3 className="text-lg font-semibold">{third.title}</h3>
              <p className="mt-2 text-sm/6 text-ink-soft">{third.body}</p>
            </article>
          </Reveal>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        {rest.slice(2).map((c, i) => (
          <Reveal key={c.title} delay={i * 0.05}>
            <article className="hairline-card h-full p-6">
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm/6 text-ink-soft">{c.body}</p>
            </article>
          </Reveal>
        ))}
        <Reveal delay={0.1}>
          <article className="hairline-card h-full p-6">
            <h3 className="text-lg font-semibold">And many others</h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-ink-soft">
              {OTHER_USES.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

/** Two real desktop views showing recall and workflows. */
function CrossfadeImage({
  a,
  b,
  alt,
}: {
  a: string;
  b: string;
  alt: string;
}) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-hairline">
      <img src={a} alt={alt} loading="lazy" className="absolute inset-0 size-full object-contain" />
      <motion.img
        src={b}
        alt=""
        loading="lazy"
        aria-hidden="true"
        className="absolute inset-0 size-full object-contain"
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function Bento() {
  return (
    <section className="container-page py-20">
      <Reveal>
        <p className="eyebrow">Memory &amp; automation</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-semibold sm:text-4xl">
          Find context. Repeat useful work.
        </h2>
      </Reveal>
      <div className="mt-10 grid gap-5 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <article className="hairline-card h-full overflow-hidden">
            <CrossfadeImage
               a={PRODUCT_SCREENSHOTS[6]?.image ?? ""}
               b={PRODUCT_SCREENSHOTS[5]?.image ?? ""}
               alt="Jarvis Universal Recall and Workflow Builder interfaces"
            />
            <div className="p-7">
              <p className="eyebrow">Memory</p>
              <h3 className="mt-1 text-xl font-semibold">Search your saved context</h3>
              <p className="mt-2 max-w-lg text-sm/6 text-ink-soft">
                Universal Recall brings memories, conversations, clipboard history and local
                documents into a single searchable workspace.
              </p>
            </div>
          </article>
        </Reveal>
        <div className="grid gap-5 lg:col-span-2">
          <Reveal delay={0.05}>
            <article className="hairline-card h-full p-7">
              <p className="eyebrow">AI routing</p>
              <h3 className="mt-1 text-lg font-semibold">Cloud AI with local fallback</h3>
              <p className="mt-2 text-sm/6 text-ink-soft">
                Settings &amp; Environment brings Gemini credentials and a local Ollama service
                together. The Control Center shows the active routing state.
              </p>
            </article>
          </Reveal>
          <Reveal delay={0.1}>
            <article className="hairline-card h-full p-7">
              <p className="eyebrow">Autonomy</p>
              <h3 className="mt-1 text-lg font-semibold">
                Automation with visible safeguards
              </h3>
              <p className="mt-2 text-sm/6 text-ink-soft">
                Review T0–T3 risk classifications, approval controls and execution logs.
                Emergency Stop remains visible in the desktop interface.
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Integrations() {
  return (
    <section className="container-page py-20">
      <Reveal>
        <p className="eyebrow">Inside J.A.R.V.I.S.</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-semibold sm:text-4xl">
          Eight focused command surfaces
        </h2>
      </Reveal>
      <Reveal delay={0.05}>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {CATEGORY_ICONS.map(({ label, Icon }) => (
            <li
              key={label}
              className="flex items-center gap-3 rounded-xl border border-hairline bg-surface px-4 py-3.5"
            >
              <Icon className="size-4 text-ink-soft" aria-hidden="true" />
              <span className="text-sm">{label}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {[
          {
            name: "Chat Terminal",
            body: "Typed requests and assistant responses in a timestamped conversation with copy controls.",
            img: PRODUCT_SCREENSHOTS[1]?.image ?? "",
          },
          {
            name: "Workflow Builder",
            body: "Trigger-and-action routines, including Morning Productivity Briefing and Critical Battery Guard.",
            img: PRODUCT_SCREENSHOTS[5]?.image ?? "",
          },
          {
            name: "Universal Recall",
            body: "Search across saved context, conversations, clipboard history and local documents.",
            img: PRODUCT_SCREENSHOTS[6]?.image ?? "",
          },
        ].map((c, i) => (
          <Reveal key={c.name} delay={i * 0.05}>
            <article className="hairline-card h-full overflow-hidden">
              <img
                src={c.img}
                alt={`${c.name} inside Jarvis`}
                loading="lazy"
                className="aspect-[16/10] w-full border-b border-hairline object-contain"
              />
              <div className="p-6">
                <h3 className="text-base font-semibold">{c.name}</h3>
                <p className="mt-2 text-sm/6 text-ink-soft">{c.body}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <SiteShell>
      <Hero />
      <TrustStrip />
      <UseCases />
      <Bento />
      <Integrations />
      <ClosingCta />
    </SiteShell>
  );
}
