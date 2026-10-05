import { createFileRoute, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { ClosingCta } from "@/components/site/ClosingCta";
import { PRODUCT_PAGES } from "@/content/product-data";
import { PRODUCT_SCREENSHOTS } from "@/content/product-gallery";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const page = PRODUCT_PAGES.find((p) => p.slug === params.slug);
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.eyebrow} — ${loaderData.title}` },
          { name: "description", content: loaderData.intro },
          { property: "og:title", content: `${loaderData.eyebrow} — ${loaderData.title}` },
          { property: "og:description", content: loaderData.intro },
           { property: "og:type", content: "website" },
           { name: "twitter:card", content: "summary_large_image" },
        ]
      : [],
  }),
  component: ProductDetail,
});

function ProductDetail() {
  const page = Route.useLoaderData();
  const screenshot =
    page.slug === "cli"
      ? PRODUCT_SCREENSHOTS[3]
      : page.slug === "api"
        ? PRODUCT_SCREENSHOTS[4]
        : page.slug === "mobile"
          ? PRODUCT_SCREENSHOTS[7]
          : PRODUCT_SCREENSHOTS[5];
  return (
    <SiteShell>
      <PageHeader eyebrow={page.eyebrow} title={page.title} intro={page.intro} />

      <section className="container-page">
        <Reveal>
          <img
            src={screenshot?.image}
            alt={screenshot?.alt ?? `${page.eyebrow} interface`}
            width={1222}
            height={768}
            loading="lazy"
            className="w-full rounded-2xl border border-hairline"
          />
        </Reveal>
      </section>

      <section className="container-page py-16">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {page.features.map((f, i) => (
            <Reveal as="li" key={f.title} delay={(i % 3) * 0.05}>
              <div className="rounded-2xl border border-hairline bg-surface p-6">
                <h2 className="text-base font-semibold">{f.title}</h2>
                <p className="mt-2 text-sm/6 text-ink-soft">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.1}>
          <dl className="mt-8 grid gap-5 sm:grid-cols-3">
            {page.spec.map((s) => (
              <div key={s.label} className="rounded-2xl bg-muted p-6">
                <dt className="eyebrow">{s.label}</dt>
                <dd className="mt-1 text-base font-medium">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <ClosingCta />
    </SiteShell>
  );
}
