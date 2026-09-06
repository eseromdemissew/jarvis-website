import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { DOCS } from "@/content/docs-data";

export const Route = createFileRoute("/docs/$slug")({
  loader: ({ params }) => {
    const doc = DOCS.find((d) => d.slug === params.slug);
    if (!doc) throw notFound();
    return doc;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Document not found — Jarvis docs" }, { name: "robots", content: "noindex" }],
      };
    }
    return {
      meta: [
        { title: `${loaderData.title} — Jarvis documentation` },
        { name: "description", content: loaderData.summary },
        { property: "og:title", content: `${loaderData.title} — Jarvis docs` },
        { property: "og:description", content: loaderData.summary },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: DocPage,
});

function DocPage() {
  const doc = Route.useLoaderData();
  const others = DOCS.filter((d) => d.slug !== doc.slug).slice(0, 4);

  return (
    <SiteShell>
      <PageHeader eyebrow={doc.group} title={doc.title} intro={doc.summary} />
      <section className="container-page grid gap-12 pb-24 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div className="max-w-2xl space-y-10">
          {doc.sections.map((s) => (
            <Reveal key={s.heading}>
              <h2 className="text-xl font-semibold">{s.heading}</h2>
              <p className="mt-3 text-base/7 text-ink-soft">{s.body}</p>
              {s.bullets && (
                <ul className="mt-4 space-y-1.5 text-sm/6 text-ink-soft">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span aria-hidden="true">·</span>
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          ))}
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="eyebrow">Keep reading</h2>
          <ul className="mt-3 space-y-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  to="/docs/$slug"
                  params={{ slug: o.slug }}
                  className="text-sm text-ink-soft hover:text-ink"
                >
                  {o.title}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/docs"
            className="mt-6 inline-block text-sm underline underline-offset-4"
          >
            All documentation
          </Link>
        </aside>
      </section>
    </SiteShell>
  );
}
