import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { ClosingCta } from "@/components/site/ClosingCta";
import { COMMUNITY_CHANNELS, COMMUNITY_EVENTS } from "@/content/docs-data";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Jarvis community — Discord, forum, GitHub and skills" },
      {
        name: "description",
        content:
          "Join the Jarvis community: live help on Discord, a searchable forum, open-source repositories and a marketplace of shared skills.",
      },
      { property: "og:title", content: "Jarvis community" },
      {
        property: "og:description",
        content: "Discord, forum, open source and the Jarvis skill marketplace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CommunityPage,
});

function CommunityPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Community"
        title="Build with other people who run Jarvis"
        intro="Routines, skills and hard-won setup advice — shared by people using Jarvis at home, in families and across teams."
      />
      <section className="container-page pb-16">
        <div className="grid gap-5 md:grid-cols-2">
          {COMMUNITY_CHANNELS.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.05}>
              <article className="hairline-card h-full p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-lg font-semibold">{c.title}</h2>
                  <span className="text-xs text-muted-foreground">{c.meta}</span>
                </div>
                <p className="mt-2 text-sm/6 text-ink-soft">{c.body}</p>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline"
                >
                  {c.action}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-page pb-8">
        <Reveal className="hairline-card p-7">
          <h2 className="text-lg font-semibold">Upcoming events</h2>
          <ul className="mt-5 divide-y divide-hairline">
            {COMMUNITY_EVENTS.map((e) => (
              <li key={e.title} className="flex flex-wrap items-center gap-x-6 gap-y-1 py-3">
                <span className="w-28 text-sm text-muted-foreground">
                  {new Date(e.date).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                  })}
                </span>
                <span className="flex-1 text-sm">{e.title}</span>
                <span className="text-xs text-muted-foreground">{e.format}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs text-muted-foreground">
            Dates are illustrative and should be replaced with the real events calendar
            before launch.
          </p>
        </Reveal>
      </section>

      <ClosingCta />
    </SiteShell>
  );
}
