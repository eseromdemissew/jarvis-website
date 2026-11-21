import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Reveal } from "@/components/site/Reveal";
import { ClosingCta } from "@/components/site/ClosingCta";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PRICING_TIERS, COMPARISON_ROWS, PRICING_FAQ } from "@/content/site-data";

const WINDOWS_DOWNLOAD_URL =
  "https://github.com/eseromdemissew/jarvis-website/releases/download/v0.1.0-beta.1/J.A.R.V.I.S_Setup.exe";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Jarvis is free for everyone, $0" },
      {
        name: "description",
        content:
          "Jarvis has no pricing. Every premium feature is free for everyone at $0 — no card, no trial, no limits.",
      },
      { property: "og:title", content: "Pricing — Jarvis is free, $0" },
      { property: "og:description", content: "All premium Jarvis features, free for everyone." },
    ],
  }),
  component: PricingPage,
});

function PricingPage() {
  return (
    <SiteShell>
      <section className="container-page pt-20 pb-8 text-center">
        <Reveal>
          <p className="eyebrow">Pricing</p>
          <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">No pricing. Everything free.</h1>
          <p className="mx-auto mt-4 max-w-xl text-base/7 text-ink-soft">
            Every premium feature is available to everyone at $0. No budget needed, no card, no
            limits.
          </p>
        </Reveal>
      </section>

      <section className="container-page pb-8">
        <div className="grid gap-5 lg:grid-cols-4">
          {PRICING_TIERS.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.05}>
              <article
                className={`flex h-full flex-col rounded-2xl border p-6 ${
                  tier.highlighted
                    ? "border-ink bg-surface shadow-[0_20px_50px_-30px_oklch(0_0_0/45%)]"
                    : "border-hairline bg-surface"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold">{tier.name}</h2>
                  {tier.highlighted && (
                    <span className="rounded-full bg-primary px-2.5 py-0.5 text-[0.6875rem] font-medium text-primary-foreground">
                      Most popular
                    </span>
                  )}
                </div>
                <p className="mt-4 text-3xl font-semibold">{tier.price}</p>
                <p className="text-xs text-muted-foreground">{tier.cadence}</p>
                <p className="mt-3 text-sm/6 text-ink-soft">{tier.blurb}</p>
                <ul className="mt-5 flex-1 space-y-2 text-sm text-ink-soft">
                  {tier.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  className="mt-6"
                  variant={tier.highlighted ? "default" : "outline"}
                >
                  {tier.name === "Teams" ? (
                    <Link to="/contact">{tier.cta}</Link>
                  ) : (
                    <a href={WINDOWS_DOWNLOAD_URL}>{tier.cta}</a>
                  )}
                </Button>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-page py-16">
        <Reveal>
          <h2 className="text-2xl font-semibold sm:text-3xl">Compare plans</h2>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-hairline bg-surface">
            <table className="w-full min-w-[42rem] text-left text-sm">
              <caption className="sr-only">Feature comparison across Jarvis plans</caption>
              <thead>
                <tr className="border-b border-hairline">
                  <th scope="col" className="px-5 py-3 font-medium">
                    Feature
                  </th>
                  {PRICING_TIERS.map((t) => (
                    <th key={t.name} scope="col" className="px-5 py-3 font-medium">
                      {t.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.label} className="border-b border-hairline last:border-0">
                    <th scope="row" className="px-5 py-3 font-normal text-ink">
                      {row.label}
                    </th>
                    {row.values.map((v, i) => (
                      <td key={i} className="px-5 py-3 text-ink-soft">
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      <section className="container-page pb-8">
        <Reveal>
          <h2 className="text-2xl font-semibold sm:text-3xl">Frequently asked</h2>
        </Reveal>
        <Reveal delay={0.05}>
          <Accordion type="single" collapsible className="mt-4 max-w-3xl">
            {PRICING_FAQ.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger className="text-left text-base">{f.q}</AccordionTrigger>
                <AccordionContent className="text-sm/6 text-ink-soft">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </section>

      <ClosingCta />
    </SiteShell>
  );
}
