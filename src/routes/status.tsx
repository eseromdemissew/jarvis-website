import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { STATUS_INCIDENTS, STATUS_SERVICES } from "@/content/docs-data";

export const Route = createFileRoute("/status")({
  head: () => ({
    meta: [
      { title: "Jarvis status — Live service health and incident history" },
      {
        name: "description",
        content:
          "Current health of the Jarvis assistant API, voice, task execution, smart-home bridge and sync, plus recent incident history.",
      },
      { property: "og:title", content: "Jarvis status" },
      { property: "og:description", content: "Live service health and incident history." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StatusPage,
});

function StatusPage() {
  const degraded = STATUS_SERVICES.filter((s) => s.state !== "Operational");

  return (
    <SiteShell>
      <PageHeader
        eyebrow="Status"
        title={degraded.length === 0 ? "All systems operational" : "Partially degraded service"}
        intro={
          degraded.length === 0
            ? "Every Jarvis service is running normally. Uptime figures cover the last 90 days."
            : `${degraded.length} service is running below normal. Everything else is operating as expected.`
        }
      />
      <section className="container-page pb-16">
        <Reveal className="hairline-card overflow-hidden">
          <ul className="divide-y divide-hairline">
            {STATUS_SERVICES.map((s) => (
              <li key={s.name} className="flex items-center gap-4 px-6 py-4">
                <span
                  aria-hidden="true"
                  className={`size-2 rounded-full ${
                    s.state === "Operational" ? "bg-success" : "bg-destructive"
                  }`}
                />
                <span className="flex-1 text-sm">{s.name}</span>
                <span className="text-xs text-muted-foreground">{s.uptime} · 90 days</span>
                <span className="w-28 text-right text-sm text-ink-soft">{s.state}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="container-page pb-24">
        <h2 className="eyebrow">Incident history</h2>
        <div className="mt-4 max-w-3xl space-y-4">
          {STATUS_INCIDENTS.map((inc, i) => (
            <Reveal key={inc.title} delay={i * 0.04}>
              <article className="hairline-card p-6">
                <div className="flex flex-wrap items-baseline gap-3">
                  <h3 className="text-base font-semibold">{inc.title}</h3>
                  <span className="rounded-full border border-hairline px-2.5 py-0.5 text-[11px]">
                    {inc.state}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {new Date(inc.date).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <p className="mt-2 text-sm/6 text-ink-soft">{inc.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-xs text-muted-foreground">
          Status data on this page is illustrative and should be wired to the real
          monitoring feed before launch.
        </p>
      </section>
    </SiteShell>
  );
}
