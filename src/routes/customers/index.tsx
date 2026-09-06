import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Reveal } from "@/components/site/Reveal";
import { ClosingCta } from "@/components/site/ClosingCta";
import { CUSTOMERS } from "@/content/site-data";

export const Route = createFileRoute("/customers/")({
  head: () => ({
    meta: [
      { title: "Customers — How people run their day with Jarvis" },
      {
        name: "description",
        content:
          "Case studies from studios, firms, engineering teams and families using Jarvis to automate inboxes, homes, code and daily routines.",
      },
      { property: "og:title", content: "Customers — How people run their day with Jarvis" },
      {
        property: "og:description",
        content: "Real results from teams and families using Jarvis every day.",
      },
    ],
  }),
  component: CustomersPage,
});

function CustomersPage() {
  return (
    <SiteShell>
      <section className="container-page pt-20 pb-10">
        <Reveal>
          <p className="eyebrow">Customers</p>
          <h1 className="mt-2 max-w-2xl text-4xl font-semibold sm:text-5xl">
            People trust Jarvis to run their day
          </h1>
          <p className="mt-4 max-w-xl text-base/7 text-ink-soft">
            {/* PLACEHOLDER: illustrative stories — replace with approved customer quotes. */}
            A few of the studios, firms, engineering teams and households that handed the
            repetitive half of the week to Jarvis.
          </p>
        </Reveal>
      </section>

      <section className="container-page pb-16">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CUSTOMERS.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 0.05}>
              <Link
                to="/customers/$slug"
                params={{ slug: c.slug }}
                className="hairline-card flex h-full flex-col p-6"
              >
                <p className="eyebrow">{c.industry}</p>
                <blockquote className="mt-3 flex-1 text-base/7">“{c.quote}”</blockquote>
                <p className="mt-4 text-sm font-medium">{c.person}</p>
                <p className="text-sm text-muted-foreground">
                  {c.role}, {c.name}
                </p>
                <div className="mt-5 border-t border-hairline pt-4">
                  <p className="text-2xl font-semibold">{c.stat}</p>
                  <p className="text-sm text-muted-foreground">{c.statLabel}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium">
                  Read the story <ArrowRight className="size-3.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <ClosingCta />
    </SiteShell>
  );
}
