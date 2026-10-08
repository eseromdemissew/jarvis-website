import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Reveal } from "@/components/site/Reveal";
import { ClosingCta } from "@/components/site/ClosingCta";
import { CUSTOMERS } from "@/content/site-data";
import { PRODUCT_SCREENSHOTS } from "@/content/product-gallery";

export const Route = createFileRoute("/customers/")({
  head: () => ({
    meta: [
      { title: "Example workflows — Jarvis" },
      { name: "description", content: "Practical examples of how Jarvis Desktop can be used: telemetry, chat, terminal, audit logs, workflows and recall." },
      { property: "og:title", content: "Example workflows — Jarvis" },
      { property: "og:description", content: "Practical, screenshot-backed examples of everyday Jarvis workflows." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CustomersPage,
});

function CustomersPage() {
  return (
    <SiteShell>
      <section className="container-page pt-20 pb-10">
        <Reveal>
          <p className="eyebrow">Example workflows</p>
          <h1 className="mt-2 max-w-2xl text-4xl font-semibold sm:text-5xl">Ways to use Jarvis every day</h1>
          <p className="mt-4 max-w-xl text-base/7 text-ink-soft">
            Practical examples based on the real Jarvis Desktop interface. These are product examples, not customer testimonials.
          </p>
        </Reveal>
      </section>
      <section className="container-page pb-16">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CUSTOMERS.map((c, i) => {
            const shot = PRODUCT_SCREENSHOTS[c.screenshot % PRODUCT_SCREENSHOTS.length]!;
            return (
              <Reveal key={c.slug} delay={(i % 3) * 0.05}>
                <Link to="/customers/$slug" params={{ slug: c.slug }} className="hairline-card flex h-full flex-col overflow-hidden">
                  <img src={shot.image} alt={shot.alt} loading="lazy" className="aspect-video w-full border-b border-hairline object-cover object-top" />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="eyebrow">{c.industry}</p>
                    <h2 className="mt-2 text-lg font-semibold">{c.name}</h2>
                    <p className="mt-2 flex-1 text-sm/6 text-ink-soft">{c.quote}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium">See how <ArrowRight className="size-3.5" /></span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
      <ClosingCta />
    </SiteShell>
  );
}
