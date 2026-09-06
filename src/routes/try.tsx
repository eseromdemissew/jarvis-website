import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/try")({
  head: () => ({
    meta: [
      { title: "Try Jarvis free — Start in under a minute" },
      {
        name: "description",
        content:
          "Create a free Jarvis account: voice and text control on one device, 50 tasks a month, no card required.",
      },
      { property: "og:title", content: "Try Jarvis free" },
      { property: "og:description", content: "Start free in under a minute. No card required." },
    ],
  }),
  component: TryPage,
});

const emailSchema = z.string().email("Enter a valid email address");

function TryPage() {
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  return (
    <SiteShell>
      <PageHeader
        eyebrow="Try Jarvis"
        title="Start free, in under a minute"
        intro="One device, 50 tasks a month, no card required. Upgrade whenever you want Jarvis running the whole day."
      />
      <section className="container-page pb-24">
        <Reveal className="max-w-lg">
          {done ? (
            <div className="rounded-2xl border border-hairline bg-surface p-8 text-center">
              <CheckCircle2 className="mx-auto size-8 text-success" aria-hidden="true" />
              <h2 className="mt-3 text-lg font-semibold">Check your inbox</h2>
              <p className="mt-2 text-sm/6 text-ink-soft">
                We've sent a sign-in link. Then grab the app for your platform.
              </p>
              <Button asChild className="mt-5">
                <Link to="/download">Download Jarvis</Link>
              </Button>
            </div>
          ) : (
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
                // PLACEHOLDER: connect to real sign-up before launch.
                setDone(true);
              }}
              className="rounded-2xl border border-hairline bg-surface p-6 sm:p-8"
            >
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                className="mt-1.5"
                aria-invalid={!!error}
                aria-describedby={error ? "email-error" : undefined}
              />
              {error && (
                <p id="email-error" className="mt-1 text-xs text-destructive">
                  {error}
                </p>
              )}
              <Button type="submit" className="mt-5 w-full">
                Create free account
              </Button>
              <p className="mt-4 text-xs text-muted-foreground">
                Already have an account?{" "}
                <Link to="/login" className="underline underline-offset-4">
                  Log in
                </Link>
              </p>
            </form>
          )}
        </Reveal>
      </section>
    </SiteShell>
  );
}
