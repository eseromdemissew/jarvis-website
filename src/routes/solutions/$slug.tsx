import { createFileRoute, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { ClosingCta } from "@/components/site/ClosingCta";
import { SOLUTION_PAGES } from "@/content/product-data";
import { PRODUCT_SCREENSHOTS } from "@/content/product-gallery";

export const Route = createFileRoute("/solutions/$slug")({
  loader: ({ params }) => {
    const page = SOLUTION_PAGES.find((p) => p.slug === params.slug);
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.eyebrow} — ${loaderData.title} | Jarvis` },
          { name: "description", content: loaderData.intro },
          { property: "og:title", content: `${loaderData.eyebrow} — Jarvis` },
          { property: "og:description", content: loaderData.intro },
           { property: "og:type", content: "website" },
           { name: "twitter:card", content: "summary_large_image" },
        ]
      : [],
  }),
  component: SolutionDetail,
});

function SolutionDetail() {
  const page = Route.useLoaderData();
  const screenshot =
    page.slug === "teams"
      ? PRODUCT_SCREENSHOTS[4]
      : page.slug === "families"
        ? PRODUCT_SCREENSHOTS[5]
        : PRODUCT_SCREENSHOTS[6];
  return (
    <SiteShell>
      <PageHeader eyebrow={page.eyebrow} title={page.title} intro={page.intro} />

      <section className="container-page grid gap-8 py-8 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <ul className="space-y-5">
            {page.points.map((p) => (
              <li key={p.title} className="border-l-2 border-hairline pl-5">
                <h2 className="text-base font-semibold">{p.title}</h2>
                <p className="mt-1 text-sm/6 text-ink-soft">{p.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.05}>
          <img
            src={screenshot?.image}
            alt={screenshot?.alt ?? "Jarvis interface"}
            width={1222}
            height={768}
            loading="lazy"
            className="w-full rounded-2xl border border-hairline"
          />
        </Reveal>
      </section>

      <ClosingCta />
    </SiteShell>
  );
}
