import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { DOCS, DOC_GROUPS } from "@/content/docs-data";

export const Route = createFileRoute("/docs/")({
  head: () => ({
    meta: [
      { title: "Jarvis documentation — Guides, concepts and API reference" },
      {
        name: "description",
        content:
          "Install Jarvis, understand memory and autonomy, automate your home, and build on the Jarvis API.",
      },
      { property: "og:title", content: "Jarvis documentation" },
      {
        property: "og:description",
        content: "Quickstart guides, core concepts and the Jarvis API reference.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DocsIndex,
});

function DocsIndex() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Documentation"
        title="Everything you need to run Jarvis well"
        intro="Start with the quickstart, then dig into memory, autonomy and the API when you're ready to build on top."
      />
      <section className="container-page space-y-12 pb-24">
        {DOC_GROUPS.map((group) => {
          const items = DOCS.filter((d) => d.group === group);
          if (items.length === 0) return null;
          return (
            <div key={group}>
              <h2 className="eyebrow">{group}</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {items.map((doc, i) => (
                  <Reveal key={doc.slug} delay={i * 0.04}>
                    <Link
                      to="/docs/$slug"
                      params={{ slug: doc.slug }}
                      className="hairline-card block h-full p-6 transition-colors hover:bg-accent"
                    >
                      <h3 className="text-base font-semibold">{doc.title}</h3>
                      <p className="mt-2 text-sm/6 text-ink-soft">{doc.summary}</p>
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium">
                        Read <ArrowRight className="size-3.5" aria-hidden="true" />
                      </span>
                      <span className="mt-2 block text-xs text-muted-foreground">
                        {doc.readTime} read
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </SiteShell>
  );
}
