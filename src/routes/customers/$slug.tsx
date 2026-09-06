import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Reveal } from "@/components/site/Reveal";
import { ClosingCta } from "@/components/site/ClosingCta";
import { CUSTOMERS } from "@/content/site-data";

export const Route = createFileRoute("/customers/$slug")({
  loader: ({ params }) => {
    const customer = CUSTOMERS.find((c) => c.slug === params.slug);
    if (!customer) throw notFound();
    return customer;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} — Jarvis customer story` },
          {
            name: "description",
            content: `How ${loaderData.name} uses Jarvis: ${loaderData.stat} ${loaderData.statLabel}.`,
          },
          { property: "og:title", content: `${loaderData.name} — Jarvis customer story` },
          { property: "og:description", content: loaderData.quote },
        ]
      : [],
  }),
  component: CustomerStory,
});

function CustomerStory() {
  const c = Route.useLoaderData();
  return (
    <SiteShell>
      <article className="container-page pt-16 pb-12">
        <Link
          to="/customers"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-ink"
        >
          <ArrowLeft className="size-3.5" /> All customers
        </Link>
        <Reveal className="mt-6">
          <p className="eyebrow">{c.industry}</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-semibold sm:text-5xl">{c.name}</h1>
          <blockquote className="mt-6 max-w-2xl border-l-2 border-ink pl-5 text-xl/8">
            “{c.quote}”
          </blockquote>
          <p className="mt-3 text-sm text-muted-foreground">
            {c.person} — {c.role}, {c.name}
          </p>
        </Reveal>

        <Reveal delay={0.05} className="mt-10 grid gap-5 sm:grid-cols-3">
          {[
            { k: c.stat, v: c.statLabel },
            { k: "2.6", v: "average tasks delegated per hour" },
            { k: "100%", v: "of processing kept in-region" },
          ].map((s) => (
            <div key={s.v} className="rounded-2xl border border-hairline bg-surface p-6">
              <p className="text-3xl font-semibold">{s.k}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.v}</p>
            </div>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="mt-12 max-w-2xl space-y-5 text-base/7 text-ink-soft">
          {/* PLACEHOLDER: full narrative copy to be supplied by the customer marketing team. */}
          <h2 className="text-2xl font-semibold text-ink">The problem</h2>
          <p>
            Before Jarvis, the week began with an hour of triage: mail, calendars, follow-ups and
            a list of small jobs that never justified a dedicated tool. Everything was urgent, and
            nothing was owned.
          </p>
          <h2 className="text-2xl font-semibold text-ink">What changed</h2>
          <p>
            {c.name} handed the recurring work to Jarvis as goals rather than steps. It drafts,
            schedules, chases and files — pausing only when a decision genuinely needs a person.
            Memory means it keeps the context of a project weeks after the last conversation.
          </p>
          <h2 className="text-2xl font-semibold text-ink">The result</h2>
          <p>
            {c.stat} {c.statLabel}, with the same headcount and no change to the tools already in
            use.
          </p>
        </Reveal>
      </article>
      <ClosingCta />
    </SiteShell>
  );
}
