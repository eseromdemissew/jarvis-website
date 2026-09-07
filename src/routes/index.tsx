import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import {
  ArrowRight,
  CalendarDays,
  Home,
  Mail,
  MapPin,
  Music,
  NotebookPen,
  Bell,
  MessageSquare,
} from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Reveal } from "@/components/site/Reveal";
import { ClosingCta } from "@/components/site/ClosingCta";
import { Button } from "@/components/ui/button";
import heroApp from "@/assets/hero-app.jpg";
import mockHome from "@/assets/mock-home.jpg";
import mockInbox from "@/assets/mock-inbox.jpg";
import mockMemory from "@/assets/mock-memory.jpg";
import { TRUST_LOGOS, USE_CASES, OTHER_USES } from "@/content/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jarvis — Your AI desktop assistant" },
      {
        name: "description",
        content:
          "Jarvis is a personal AI assistant for desktop and phone: voice and text control, autonomous multi-step tasks, smart home, inbox and calendar, with memory that lasts.",
      },
      { property: "og:title", content: "Jarvis — Your AI desktop assistant" },
      {
        property: "og:description",
        content:
          "Give Jarvis a goal and it plans, acts and reports back — across your desktop, your phone and the tools you already use.",
      },
    ],
  }),
  component: HomePage,
});

const CATEGORY_ICONS = [
  { label: "Calendar", Icon: CalendarDays },
  { label: "Email", Icon: Mail },
  { label: "Smart Home", Icon: Home },
  { label: "Notes", Icon: NotebookPen },
  { label: "Messaging", Icon: MessageSquare },
  { label: "Music", Icon: Music },
  { label: "Maps", Icon: MapPin },
  { label: "Reminders", Icon: Bell },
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
        Speak or type. Jarvis plans the steps, runs them across your apps and devices, and
        remembers everything you've agreed on.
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
          <Link to="/demo">Contact sales</Link>
        </Button>
      </motion.div>

      <div ref={ref} className="mt-16">
        <motion.div style={{ y }} className="overflow-hidden rounded-2xl border border-hairline bg-surface shadow-[0_30px_70px_-40px_oklch(0_0_0/45%)]">
          {/* PLACEHOLDER: replace with a final captured screenshot of the shipping Jarvis desktop app. */}
          <img
            src={heroApp}
            alt="The Jarvis desktop app showing a conversation panel beside a running multi-step task list"
            width={1600}
            height={1008}
            className="w-full"
          />
        </motion.div>
      </div>
    </section>
  );
}

function TrustStrip() {
  return (
    <section className="container-page py-14">
      <Reveal className="text-center">
        <p className="eyebrow">People trust Jarvis to run their day</p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {/* PLACEHOLDER: generic wordmarks — swap for approved customer logos before launch. */}
          {TRUST_LOGOS.map((logo) => (
            <li
              key={logo}
              className="text-sm font-semibold tracking-wide text-muted-foreground uppercase"
            >
              {logo}
            </li>
          ))}
        </ul>
        <Link
          to="/customers"
          className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-ink underline-offset-4 hover:underline"
        >
          Hear from our customers <ArrowRight className="size-3.5" />
        </Link>
      </Reveal>
    </section>
  );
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
          One assistant for the parts of the day that never fit anywhere
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <article className="hairline-card h-full overflow-hidden">
            <img
              src={mockHome}
              alt="Jarvis smart home panel with room lighting, thermostat and door locks"
              width={1200}
              height={912}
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
                src={mockInbox}
                alt="Jarvis inbox triage beside a weekly calendar"
                width={1200}
                height={912}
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

/** Two mockups crossfading on a slow loop to imply a live product. */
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
      <img src={a} alt={alt} loading="lazy" className="absolute inset-0 size-full object-cover object-top" />
      <motion.img
        src={b}
        alt=""
        loading="lazy"
        aria-hidden="true"
        className="absolute inset-0 size-full object-cover object-top"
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
        <p className="eyebrow">Learn &amp; work together</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-semibold sm:text-4xl">
          It gets better the longer you use it
        </h2>
      </Reveal>
      <div className="mt-10 grid gap-5 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <article className="hairline-card h-full overflow-hidden">
            <CrossfadeImage
              a={mockMemory}
              b={mockHome}
              alt="Jarvis memory panel showing learned preferences and a daily routine"
            />
            <div className="p-7">
              <p className="eyebrow">Memory</p>
              <h3 className="mt-1 text-xl font-semibold">Learns your habits &amp; routines</h3>
              <p className="mt-2 max-w-lg text-sm/6 text-ink-soft">
                Preferences, people, projects and the way you like things phrased — kept in a
                memory you can read, edit and delete at any time.
              </p>
            </div>
          </article>
        </Reveal>
        <div className="grid gap-5 lg:col-span-2">
          <Reveal delay={0.05}>
            <article className="hairline-card h-full p-7">
              <p className="eyebrow">Integrations</p>
              <h3 className="mt-1 text-lg font-semibold">Works where you already are</h3>
              <p className="mt-2 text-sm/6 text-ink-soft">
                Message Jarvis from chat, email or your phone and it picks up the same thread it
                had on your desktop.
              </p>
            </article>
          </Reveal>
          <Reveal delay={0.1}>
            <article className="hairline-card h-full p-7">
              <p className="eyebrow">Autonomy</p>
              <h3 className="mt-1 text-lg font-semibold">
                Handles long-running tasks in the background
              </h3>
              <p className="mt-2 text-sm/6 text-ink-soft">
                Close the lid. Jarvis keeps working, pauses for approval when a step is
                irreversible, and reports back when it's done.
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
        <p className="eyebrow">Able to work with dozens of tools</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-semibold sm:text-4xl">
          Connected to the things you use every day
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
            name: "Calendar & scheduling",
            body: "Finds the slot, books the room, sends the invite and reschedules when something slips.",
            img: mockInbox,
          },
          {
            name: "Home automation hubs",
            body: "Discovers your devices, groups them by room, and builds routines from your habits.",
            img: mockHome,
          },
          {
            name: "Notes & knowledge",
            body: "Reads your documents for context and files new notes exactly where you'd have put them.",
            img: mockMemory,
          },
        ].map((c, i) => (
          <Reveal key={c.name} delay={i * 0.05}>
            <article className="hairline-card h-full overflow-hidden">
              <img
                src={c.img}
                alt={`${c.name} inside Jarvis`}
                loading="lazy"
                className="aspect-[16/10] w-full border-b border-hairline object-cover object-top"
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
