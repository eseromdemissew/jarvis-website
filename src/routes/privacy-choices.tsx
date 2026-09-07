import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/privacy-choices")({
  head: () => ({
    meta: [
      { title: "Your privacy choices — Jarvis" },
      {
        name: "description",
        content:
          "Choose what Jarvis remembers, which analytics you allow, and which emails you receive. Change any of it whenever you like.",
      },
      { property: "og:title", content: "Your privacy choices — Jarvis" },
      {
        property: "og:description",
        content: "Control memory, analytics and email preferences for Jarvis.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyChoicesPage,
});

const CHOICES = [
  {
    id: "memory",
    label: "Long-term memory",
    help: "Let Jarvis remember preferences and facts between conversations.",
    initial: true,
  },
  {
    id: "analytics",
    label: "Product analytics",
    help: "Share anonymous usage patterns so we can improve the assistant.",
    initial: true,
  },
  {
    id: "personalised",
    label: "Personalised suggestions",
    help: "Use your activity to suggest routines and shortcuts.",
    initial: false,
  },
  {
    id: "emails",
    label: "Product emails",
    help: "Welcome guide, release notes and occasional tips. Account and security emails always send.",
    initial: true,
  },
] as const;

function PrivacyChoicesPage() {
  const [values, setValues] = useState<Record<string, boolean>>(
    () => Object.fromEntries(CHOICES.map((c) => [c.id, c.initial])) as Record<string, boolean>,
  );
  const [saved, setSaved] = useState(false);

  return (
    <SiteShell>
      <PageHeader
        eyebrow="Privacy"
        title="Your privacy choices"
        intro="Everything Jarvis remembers or measures is optional. Set it here and it applies across desktop, mobile and the CLI."
      />
      <section className="container-page pb-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_320px] lg:items-start">
          <Reveal className="hairline-card divide-y divide-hairline">
            {CHOICES.map((c) => (
              <div key={c.id} className="flex items-start justify-between gap-6 p-6">
                <div>
                  <Label htmlFor={c.id} className="text-sm font-medium">
                    {c.label}
                  </Label>
                  <p className="mt-1 max-w-md text-sm/6 text-ink-soft">{c.help}</p>
                </div>
                <Switch
                  id={c.id}
                  checked={values[c.id] ?? false}
                  onCheckedChange={(v) => {
                    setValues((prev) => ({ ...prev, [c.id]: v }));
                    setSaved(false);
                  }}
                />
              </div>
            ))}
            <div className="flex flex-wrap items-center gap-3 p-6">
              <Button onClick={() => setSaved(true)}>Save my choices</Button>
              {saved && (
                <span className="inline-flex items-center gap-1.5 text-sm text-success">
                  <CheckCircle2 className="size-4" aria-hidden="true" /> Preferences saved
                </span>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.05} className="hairline-card p-6">
            <h2 className="text-sm font-semibold">Related</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/privacy" className="text-ink-soft underline-offset-4 hover:underline">
                  Read the privacy policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-ink-soft underline-offset-4 hover:underline">
                  Read the terms of service
                </Link>
              </li>
              <li>
                <Link to="/docs" className="text-ink-soft underline-offset-4 hover:underline">
                  How memory works
                </Link>
              </li>
            </ul>
            <p className="mt-5 text-xs text-muted-foreground">
              Signed-out choices are stored on this device. Sign in to apply them everywhere.
            </p>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}
