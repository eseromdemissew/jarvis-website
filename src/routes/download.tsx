import { createFileRoute, Link } from "@tanstack/react-router";
import { Download, Monitor } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";

const WINDOWS_DOWNLOAD_URL =
  "https://github.com/eseromdemissew/jarvis-website/releases/download/v0.1.0-beta.1/J.A.R.V.I.S_Setup.exe";

export const Route = createFileRoute("/download")({
  head: () => ({
    meta: [
      { title: "Download J.A.R.V.I.S. for Windows" },
      {
        name: "description",
        content: "Download the J.A.R.V.I.S. desktop assistant for Windows 10 or 11 (64-bit).",
      },
      { property: "og:title", content: "Download J.A.R.V.I.S. for Windows" },
      {
        property: "og:description",
        content: "Get the J.A.R.V.I.S. desktop assistant for Windows 10 or 11 (64-bit).",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DownloadPage,
});

function DownloadPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Windows desktop app"
        title="Download J.A.R.V.I.S. for Windows"
        intro="Install the J.A.R.V.I.S. desktop assistant on a Windows 10 or 11 (64-bit) computer. This is a beta release."
      >
        <Button asChild size="lg">
          <a href={WINDOWS_DOWNLOAD_URL}>
            <Download className="mr-2 size-4" aria-hidden="true" />
            Download for Windows
          </a>
        </Button>
      </PageHeader>

      <section className="container-page pb-16">
        <Reveal>
          <article className="hairline-card mx-auto max-w-2xl p-7">
            <div className="flex items-center gap-3">
              <Monitor className="size-5" aria-hidden="true" />
              <h2 className="text-lg font-semibold">Windows desktop</h2>
              <span className="ml-auto text-xs text-muted-foreground">.exe · Beta</span>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              <li>Windows 10 or 11 (64-bit)</li>
              <li>8 GB RAM recommended</li>
              <li>A microphone is required for voice control</li>
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button asChild size="sm">
                <a href={WINDOWS_DOWNLOAD_URL}>
                  <Download className="mr-2 size-4" aria-hidden="true" />
                  Download J.A.R.V.I.S. Setup
                </a>
              </Button>
              <span className="text-xs text-muted-foreground">Version 0.1.0-beta.1</span>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Need help getting started? Visit the <Link to="/docs" className="underline underline-offset-4">documentation</Link>.
            </p>
          </article>
        </Reveal>
      </section>
    </SiteShell>
  );
}
