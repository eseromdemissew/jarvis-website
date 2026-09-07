export type LegalSection = { title: string; paragraphs: string[] };

export function LegalBody({ sections }: { sections: LegalSection[] }) {
  return (
    <section className="container-page pb-20">
      <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
        <nav aria-label="On this page" className="hidden lg:block">
          <p className="eyebrow">On this page</p>
          <ul className="mt-3 space-y-2">
            {sections.map((s) => (
              <li key={s.title}>
                <a
                  href={`#${slug(s.title)}`}
                  className="text-sm text-muted-foreground hover:text-ink"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="max-w-2xl space-y-10">
          {sections.map((s) => (
            <article key={s.title} id={slug(s.title)} className="scroll-mt-24">
              <h2 className="text-lg font-semibold">{s.title}</h2>
              <div className="mt-3 space-y-4">
                {s.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)} className="text-base/7 text-ink-soft">
                    {p}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function slug(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
