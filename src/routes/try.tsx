import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/try")({
  head: () => ({
    meta: [
      { title: "Try Jarvis free — Live demo or download" },
      { name: "description", content: "Try Jarvis in your browser with the live demo, or download it free for Windows, Linux and Android. No account needed." },
      { property: "og:title", content: "Try Jarvis free" },
      { property: "og:description", content: "Live browser demo or free download. No account, no card." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TryPage,
});

function TryPage() {
  return (
    <SiteShell>
      <PageHeader eyebrow="Try Jarvis" title="Start free, right now" intro="No account, no card. Every feature is free at $0." />
      <section className="container-page pb-24">
        <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
          <Reveal>
            <div className="rounded-2xl border border-hairline bg-surface p-6 sm:p-8">
              <h2 className="text-lg font-semibold">Talk to Jarvis in your browser</h2>
              <p className="mt-2 text-sm/6 text-ink-soft">Ask questions and see how Jarvis plans tasks — instantly.</p>
              <Button asChild className="mt-5 w-full"><Link to="/demo">Open live demo</Link></Button>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="rounded-2xl border border-hairline bg-surface p-6 sm:p-8">
              <h2 className="text-lg font-semibold">Install the full app</h2>
              <p className="mt-2 text-sm/6 text-ink-soft">Windows, Linux and Android. macOS coming soon.</p>
              <Button asChild variant="outline" className="mt-5 w-full"><Link to="/download">Download free</Link></Button>
            </div>
          </Reveal>
        </div>
        <p className="mt-6 text-xs text-muted-foreground">
          Questions? <Link to="/contact" className="underline underline-offset-4">Contact us</Link>
        </p>
      </section>
    </SiteShell>
  );
}
