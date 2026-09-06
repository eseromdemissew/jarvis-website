import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { BLOG_POSTS } from "@/content/site-data";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Jarvis blog — Engineering, product and research notes" },
      {
        name: "description",
        content:
          "How Jarvis plans tasks, designs auditable memory and keeps voice local. Notes from the team building the assistant.",
      },
      { property: "og:title", content: "Jarvis blog" },
      {
        property: "og:description",
        content: "Engineering, product and research notes from the Jarvis team.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Blog"
        title="Notes from the team building Jarvis"
        intro="How the planner works, what we learned putting an assistant in people's homes, and the decisions behind memory and privacy."
      />
      <section className="container-page pb-24">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.04}>
              <Link
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="hairline-card flex h-full flex-col p-6 transition-colors hover:bg-accent"
              >
                <p className="eyebrow">{post.category}</p>
                <h2 className="mt-2 text-lg font-semibold">{post.title}</h2>
                <p className="mt-2 flex-1 text-sm/6 text-ink-soft">{post.excerpt}</p>
                <p className="mt-4 text-xs text-muted-foreground">
                  {new Date(post.date).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}{" "}
                  · {post.readTime}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
