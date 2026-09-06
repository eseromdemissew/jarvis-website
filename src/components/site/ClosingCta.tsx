import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "./Reveal";

/** Two-part closing band reused on Home, Enterprise and product pages. */
export function ClosingCta() {
  return (
    <section className="container-page py-20">
      <Reveal className="grid gap-8 rounded-3xl bg-primary p-8 text-primary-foreground sm:p-12 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="text-3xl font-semibold sm:text-4xl">Build more with Jarvis</h2>
          <p className="mt-3 max-w-md text-sm/6 opacity-75">
            Give Jarvis a goal and it plans, acts and reports back — across your desktop,
            your phone and the tools you already use.
          </p>
          <Button asChild variant="secondary" className="mt-6">
            <Link to="/try">Get started</Link>
          </Button>
        </div>
        <div className="rounded-2xl border border-white/15 bg-white/5 p-6">
          <h3 className="text-lg font-semibold">Need Jarvis for your family or team?</h3>
          <p className="mt-2 text-sm/6 opacity-75">
            Shared routines, pooled usage, centralised billing, SSO and audit logs — with
            onboarding help from our team.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Button asChild variant="secondary" size="sm">
              <Link to="/demo">Contact us</Link>
            </Button>
            <Link
              to="/enterprise"
              className="inline-flex items-center gap-1 text-sm underline-offset-4 hover:underline"
            >
              Learn about Jarvis Enterprise
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
