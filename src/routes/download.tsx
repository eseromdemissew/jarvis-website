import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Apple, CheckCircle2, Download, Monitor, Smartphone, Terminal } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { ClosingCta } from "@/components/site/ClosingCta";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DOWNLOADS } from "@/content/site-data";

export const Route = createFileRoute("/download")({
  head: () => ({
    meta: [
      { title: "Download Jarvis — Windows, macOS, Linux & Android" },
      {
        name: "description",
        content:
          "Get the Jarvis assistant for Windows, macOS, Linux and Android. Version 2.6.0, free to start, no card required.",
      },
      { property: "og:title", content: "Download Jarvis" },
      {
        property: "og:description",
        content: "Jarvis 2.6.0 for Windows, macOS, Linux and Android. Free to start.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DownloadPage,
});

const ICONS = {
  windows: Monitor,
  macos: Apple,
  linux: Terminal,
  android: Smartphone,
} as const;

const emailSchema = z.string().email("Enter a valid email address");

function DownloadPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Download"
        title="Get Jarvis on every device you use"
        intro="Version 2.6.0, released 1 September 2026. Free to start — sign in with the same account everywhere and your memory, tasks and routines follow you."
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/try">Create a free account</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/docs/$slug" params={{ slug: "quickstart" }}>
              Read the quickstart
            </Link>
          </Button>
        </div>
      </PageHeader>

      <section className="container-page pb-4">
        <div className="grid gap-5 md:grid-cols-2">
          {DOWNLOADS.map((d, i) => {
            const Icon = ICONS[d.id as keyof typeof ICONS] ?? Download;
            return (
              <Reveal key={d.id} delay={i * 0.05}>
                <article className="hairline-card h-full p-7">
                  <div className="flex items-center gap-3">
                    <Icon className="size-5" aria-hidden="true" />
                    <h2 className="text-lg font-semibold">{d.label}</h2>
                    <span className="ml-auto text-xs text-muted-foreground">
                      {d.comingSoon ? "Coming soon" : `${d.ext} · ${d.size}`}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-1.5 text-sm text-ink-soft">
                    {d.requirements.map((r) => (
                      <li key={r} className="flex gap-2">
                        <span aria-hidden="true">·</span>
                        {r}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {d.comingSoon ? (
                      <Button size="sm" variant="outline" disabled>
                        Coming soon
                      </Button>
                    ) : (
                      <Button asChild size="sm">
                        <a href={d.file} download>
                          Download for {d.label}
                        </a>
                      </Button>
                    )}
                    <span className="text-xs text-muted-foreground">v{d.version}</span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section id="get-the-link" className="container-page scroll-mt-24 py-16">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <h2 className="text-2xl font-semibold sm:text-3xl">
              Send me the welcome guide
            </h2>
            <p className="mt-3 max-w-md text-sm/6 text-ink-soft">
              Leave your email and we'll send a "Welcome to Jarvis" note with your download
              links, plus a thank-you with the five things worth setting up in your first
              hour.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-ink-soft">
              <li>· Welcome to Jarvis — what it can do on day one</li>
              <li>· Thanks for downloading — a five-minute setup checklist</li>
              <li>· Release notes when a new version ships</li>
            </ul>
          </Reveal>
          <Reveal delay={0.05}>
            <DownloadEmailForm />
          </Reveal>
        </div>
      </section>

      <section className="container-page pb-8">
        <Reveal className="hairline-card p-7">
          <h2 className="text-lg font-semibold">Other ways to install</h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-3">
            <div>
              <h3 className="text-sm font-medium">Command line</h3>
              <p className="mt-1.5 text-sm/6 text-ink-soft">
                <code className="rounded bg-accent px-1.5 py-0.5 text-xs">
                  npm i -g @jarvis/cli
                </code>
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium">Package managers</h3>
              <p className="mt-1.5 text-sm/6 text-ink-soft">
                Homebrew, winget and Flatpak builds track the stable channel.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium">Managed rollout</h3>
              <p className="mt-1.5 text-sm/6 text-ink-soft">
                Silent installs and configuration profiles are available on{" "}
                <Link to="/enterprise" className="underline underline-offset-4">
                  Enterprise
                </Link>
                .
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <ClosingCta />
    </SiteShell>
  );
}

function DownloadEmailForm() {
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="rounded-2xl border border-hairline bg-surface p-8 text-center">
        <CheckCircle2 className="mx-auto size-8 text-success" aria-hidden="true" />
        <h3 className="mt-3 text-lg font-semibold">Welcome to Jarvis</h3>
        <p className="mt-2 text-sm/6 text-ink-soft">
          Thanks for downloading — your welcome note and setup checklist are on their way.
        </p>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const value = String(new FormData(e.currentTarget).get("email") ?? "");
        const result = emailSchema.safeParse(value);
        if (!result.success) {
          setError(result.error.issues[0]?.message ?? "Invalid email");
          return;
        }
        setError(null);
        // PLACEHOLDER: connect to the email service before launch.
        setSent(true);
      }}
      className="rounded-2xl border border-hairline bg-surface p-6 sm:p-8"
    >
      <Label htmlFor="download-email">Email address</Label>
      <Input
        id="download-email"
        name="email"
        type="email"
        placeholder="you@example.com"
        className="mt-1.5"
        aria-invalid={!!error}
        aria-describedby={error ? "download-email-error" : undefined}
      />
      {error && (
        <p id="download-email-error" className="mt-1 text-xs text-destructive">
          {error}
        </p>
      )}
      <Button type="submit" className="mt-5 w-full">
        Send my welcome email
      </Button>
      <p className="mt-4 text-xs text-muted-foreground">
        One welcome email, one thank-you, and release notes. Unsubscribe any time.
      </p>
    </form>
  );
}
