import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHeader } from "@/components/site/PageHeader";
import { Reveal } from "@/components/site/Reveal";
import { ClosingCta } from "@/components/site/ClosingCta";
import { BLOG_POSTS } from "@/content/site-data";
import { BLOG_BODIES } from "@/content/docs-data";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = BLOG_POSTS.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post, body: BLOG_BODIES[post.slug] ?? [] };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Post not found — Jarvis blog" }, { name: "robots", content: "noindex" }],
      };
    }
    const { post } = loaderData;
    return {
      meta: [
        { title: `${post.title} — Jarvis blog` },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: BlogPost,
});

function BlogPost() {
  const { post, body } = Route.useLoaderData();
  const more = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <SiteShell>
      <PageHeader eyebrow={post.category} title={post.title} intro={post.excerpt}>
        <p className="text-xs text-muted-foreground">
          {new Date(post.date).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}{" "}
          · {post.readTime}
        </p>
      </PageHeader>
      <section className="container-page pb-16">
        <div className="max-w-2xl space-y-6">
          {body.map((para) => (
            <Reveal key={para.slice(0, 24)}>
              <p className="text-base/7 text-ink-soft">{para}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="container-page pb-8">
        <h2 className="eyebrow">More from the blog</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {more.map((p) => (
            <Link
              key={p.slug}
              to="/blog/$slug"
              params={{ slug: p.slug }}
              className="hairline-card p-5 transition-colors hover:bg-accent"
            >
              <h3 className="text-sm font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm/6 text-ink-soft">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
      <ClosingCta />
    </SiteShell>
  );
}
