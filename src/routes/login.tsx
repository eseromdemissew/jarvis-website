import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { SiteShell } from "@/components/site/SiteShell";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log in — Jarvis" },
      {
        name: "description",
        content: "Sign in to your Jarvis account to manage devices, memory, skills and billing.",
      },
      { property: "og:title", content: "Log in to Jarvis" },
      { property: "og:description", content: "Access your Jarvis account." },
    ],
  }),
  component: LoginPage,
});

const schema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

function LoginPage() {
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <SiteShell>
      <section className="container-page flex justify-center py-24">
        <Reveal className="w-full max-w-sm">
          <h1 className="text-center text-2xl font-semibold">Welcome back</h1>
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              const data = Object.fromEntries(new FormData(e.currentTarget));
              const result = schema.safeParse(data);
              if (!result.success) {
                const next: { email?: string; password?: string } = {};
                for (const i of result.error.issues)
                  next[i.path[0] as "email" | "password"] = i.message;
                setErrors(next);
                setNotice(null);
                return;
              }
              setErrors({});
              // PLACEHOLDER: connect to the real auth service before launch.
              setNotice("Signed in — this demo build has no account backend yet.");
            }}
            className="mt-6 rounded-2xl border border-hairline bg-surface p-6"
          >
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" className="mt-1.5" aria-invalid={!!errors.email} />
            {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}

            <Label htmlFor="password" className="mt-4 block">
              Password
            </Label>
            <Input
              id="password"
              name="password"
              type="password"
              className="mt-1.5"
              aria-invalid={!!errors.password}
            />
            {errors.password && <p className="mt-1 text-xs text-destructive">{errors.password}</p>}

            <Button type="submit" className="mt-5 w-full">
              Log in
            </Button>
            {notice && (
              <p role="status" className="mt-3 text-center text-xs text-success">
                {notice}
              </p>
            )}
            <p className="mt-4 text-center text-xs text-muted-foreground">
              New here?{" "}
              <Link to="/try" className="underline underline-offset-4">
                Create a free account
              </Link>
            </p>
          </form>
        </Reveal>
      </section>
    </SiteShell>
  );
}
