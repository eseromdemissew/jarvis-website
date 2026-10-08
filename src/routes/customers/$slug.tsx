import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Reveal } from "@/components/site/Reveal";
import { ClosingCta } from "@/components/site/ClosingCta";
import { CUSTOMERS } from "@/content/site-data";
import { PRODUCT_SCREENSHOTS } from "@/content/product-gallery";

export const Route = createFileRoute("/customers/$slug")({
  loader: ({ params }) => {
    const customer = CUSTOMERS.find((c) => c.slug === params.slug);
    if (!customer) throw notFound();
    return customer;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} — Jarvis workflow` },
          { name: "description", content: loaderData.quote },
          { property: "og:title", content: `${loaderData.name} — Jarvis workflow` },
          { property: "og:description", content: loaderData.quote },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Not found" }, { name: "robots", content: "noindex" }],
  }),
  component: CustomerStory,
});

function CustomerStory() {
  const c = Route.useLoaderData();
  const shot = PRODUCT_SCREENSHOTS[c.screenshot % PRODUCT_SCREENSHOTS.length]!;
  return (
    <SiteShell>
      <article className="container-page pt-16 pb-12">
        <Link to="/customers" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-ink">
          <ArrowLeft className="size-3.5" /> All workflows
        </Link>
        <Reveal className="mt-6">
          <p className="eyebrow">{c.industry}</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-semibold sm:text-5xl">{c.name}</h1>
          <p className="mt-5 max-w-2xl text-lg/8 text-ink-soft">{c.quote}</p>
        </Reveal>
        <Reveal delay={0.05} className="mt-10">
          <img src={shot.image} alt={shot.alt} className="w-full rounded-2xl border border-hairline" />
          <p className="mt-3 text-sm text-muted-foreground">{shot.title} — {shot.description}</p>
        </Reveal>
        <Reveal delay={0.1} className="mt-10 max-w-2xl space-y-4 text-base/7 text-ink-soft">
          <h2 className="text-2xl font-semibold text-ink">How to try it</h2>
          <p>Download Jarvis, open {c.industry} from the sidebar, and follow the on-screen controls. Actions that affect your computer use Jarvis risk tiers (T0–T3) and can be reviewed in the Execution Audit Logs.</p>
        </Reveal>
      </article>
      <ClosingCta />
    </SiteShell>
  );
}
