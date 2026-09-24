import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Jarvis — Built by Eserom Demissew" },
      { name: "description", content: "Jarvis is a free AI desktop assistant for Windows, Linux and Android, designed and developed by Eserom Demissew." },
      { property: "og:title", content: "About Jarvis" },
      { property: "og:description", content: "The story and developer behind the Jarvis AI assistant." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteShell>
      <PageHeader eyebrow="About" title="An assistant that actually does the work" intro="Jarvis is a free, local-first AI assistant that listens, plans and acts across your computer and phone." />
      <section className="container-page grid gap-6 pb-24 lg:grid-cols-2">
        <Reveal>
          <article className="hairline-card h-full p-7">
            <h2 className="text-lg font-semibold">The project</h2>
            <p className="mt-3 text-sm/6 text-ink-soft">
              Jarvis combines voice and text control, autonomous multi-step execution, system automation, persistent memory
              and a coding companion in one desktop app. Safety is built in: every action is classified into risk tiers,
              Tier 3 actions require a biometric face check, and every step is written to a SHA-256 hash-chained audit log.
            </p>
            <p className="mt-3 text-sm/6 text-ink-soft">
              Jarvis ships for Windows (.exe installer), Linux (install.sh) and Android (.apk). A macOS build is coming soon.
              Every feature is free for everyone.
            </p>
          </article>
        </Reveal>
        <Reveal delay={0.05}>
          <article className="hairline-card h-full p-7">
            <h2 className="text-lg font-semibold">The developer</h2>
            <p className="mt-3 text-sm/6 text-ink-soft">
              Jarvis is designed and built by Eserom Demissew, an independent software developer focused on practical AI
              that runs on your own devices and respects your privacy.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button asChild size="sm">
                <a href="https://eserom.vercel.app" target="_blank" rel="noreferrer noopener">Visit eserom.vercel.app</a>
              </Button>
              <Button asChild size="sm" variant="outline">
                <Link to="/contact">Contact</Link>
              </Button>
            </div>
          </article>
        </Reveal>
      </section>
    </SiteShell>
  );
}
