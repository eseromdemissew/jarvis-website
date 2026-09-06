import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { CHANGELOG } from "@/content/site-data";

export const Route = createFileRoute("/changelog")({
  head: () => ({
    meta: [
      { title: "Jarvis changelog — What shipped in every release" },
      {
        name: "description",
        content:
          "New features, improvements and fixes in each Jarvis release, from 2.4.1 through the current 2.6.0 build.",
      },
      { property: "og:title", content: "Jarvis changelog" },
      { property: "og:description", content: "What shipped in every Jarvis release." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChangelogPage,
});

const TAG_STYLES: Record<string, string> = {
  New: "bg-primary text-primary-foreground",
  Improved: "bg-accent text-ink",
  Fixed: "border border-hairline text-ink-soft",
};

function ChangelogPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Changelog"
        title="What we shipped"
        intro="Stable releases land roughly every two weeks. Beta builds are available in Settings → Updates."
      />
      <section className="container-page pb-24">
        <div className="max-w-3xl space-y-10">
          {CHANGELOG.map((release, i) => (
            <Reveal key={release.version} delay={i * 0.04}>
              <article className="hairline-card p-7">
                <div className="flex flex-wrap items-baseline gap-3">
                  <h2 className="text-xl font-semibold">Version {release.version}</h2>
                  <span className="text-xs text-muted-foreground">
                    {new Date(release.date).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <ul className="mt-5 space-y-3">
                  {release.entries.map((entry) => (
                    <li key={entry.text} className="flex flex-wrap items-start gap-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          TAG_STYLES[entry.tag] ?? ""
                        }`}
                      >
                        {entry.tag}
                      </span>
                      <span className="flex-1 text-sm/6 text-ink-soft">{entry.text}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
