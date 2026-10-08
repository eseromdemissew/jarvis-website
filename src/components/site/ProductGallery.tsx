import { useState } from "react";
import { Expand } from "lucide-react";
import { PRODUCT_SCREENSHOTS, type ProductScreenshot } from "@/content/product-gallery";
import { Button } from "@/components/ui/button";
import { Reveal } from "./Reveal";

function GalleryItem({ item, index, onOpen }: { item: ProductScreenshot; index: number; onOpen: () => void }) {
  return (
    <Reveal delay={(index % 2) * 0.05}>
      <article className="group overflow-hidden rounded-2xl border border-hairline bg-surface">
        <Button
          type="button"
          variant="ghost"
          onClick={onOpen}
          className="relative block h-auto w-full cursor-zoom-in overflow-hidden rounded-none border-b border-hairline p-0 text-left"
          aria-label={`View ${item.title} screenshot`}
        >
          <img
            src={item.image}
            alt={item.alt}
            width={1222}
            height={768}
            loading={index < 2 ? "eager" : "lazy"}
            className="aspect-[1222/768] w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
          />
          <span className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full border border-hairline bg-surface/90 opacity-0 shadow-card backdrop-blur-sm transition-opacity group-hover:opacity-100">
            <Expand className="size-4" aria-hidden="true" />
          </span>
        </Button>
        <div className="p-5 sm:p-6">
          <h3 className="text-base font-semibold">
            <a href={item.image} target="_blank" rel="noopener noreferrer" className="hover:underline">{item.title}</a>
          </h3>
          <p className="mt-2 text-sm/6 text-ink-soft">{item.description}</p>
        </div>
      </article>
    </Reveal>
  );
}

import { useEffect } from "react";

export function ProductGallery({ limit }: { limit?: number }) {
  const [selected, setSelected] = useState<ProductScreenshot | null>(null);
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);
  const items = typeof limit === "number" ? PRODUCT_SCREENSHOTS.slice(0, limit) : PRODUCT_SCREENSHOTS;

  return (
    <>
      <div className="grid gap-5 lg:grid-cols-2">
        {items.map((item, index) => (
          <GalleryItem key={item.title} item={item} index={index} onOpen={() => setSelected(item)} />
        ))}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.title} screenshot`}
          className="fixed inset-0 z-50 grid place-items-center bg-foreground/80 p-3 backdrop-blur-sm sm:p-8"
          onClick={() => setSelected(null)}
        >
          <div className="relative w-full max-w-7xl" onClick={(event) => event.stopPropagation()}>
            <img src={selected.image} alt={selected.alt} className="max-h-[86vh] w-full rounded-xl object-contain shadow-lift" />
            <a href={selected.image} target="_blank" rel="noopener noreferrer" className="absolute top-3 left-3 rounded-md bg-surface px-3 py-1.5 text-sm font-medium shadow-card">Open full size</a>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3"
            >
              Close
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
