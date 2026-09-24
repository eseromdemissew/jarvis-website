import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { ContactForm } from "@/components/site/ContactForm";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Reach the Jarvis developer" },
      { name: "description", content: "Send a message about Jarvis: support, feedback, partnerships or bug reports. Replies come by email." },
      { property: "og:title", content: "Contact Jarvis" },
      { property: "og:description", content: "Questions, feedback or support for Jarvis." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteShell>
      <PageHeader eyebrow="Contact" title="Get in touch" intro="Support, feedback, bug reports or partnerships — your message goes straight to the developer." />
      <section className="container-page pb-24">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <ContactForm heading="Send a message" />
          </Reveal>
          <Reveal delay={0.05}>
            <div className="rounded-2xl border border-hairline bg-surface p-6">
              <h2 className="text-base font-semibold">Other ways to reach us</h2>
              <ul className="mt-4 space-y-3 text-sm/6 text-ink-soft">
                <li>Developer website: <a className="underline underline-offset-4" href="https://eserom.vercel.app" target="_blank" rel="noreferrer noopener">eserom.vercel.app</a></li>
                <li>Try the live assistant on the Demo page.</li>
                <li>Read setup and troubleshooting guides in the Docs.</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}
