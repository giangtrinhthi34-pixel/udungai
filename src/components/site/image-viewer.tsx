import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { useState, type KeyboardEvent } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export type ViewerItem = { src: string; label: string };

type Props = {
  items: ViewerItem[];
  title: string;
  index: number | null;
  onIndexChange: (index: number | null) => void;
};

function Viewer({ items, title, index, onIndexChange }: Props) {
  const item = index === null ? undefined : items[index];
  const step = (delta: number) => {
    if (index !== null) onIndexChange((index + delta + items.length) % items.length);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  };

  return (
    <Dialog open={item !== undefined} onOpenChange={(open) => !open && onIndexChange(null)}>
      <DialogContent
        onKeyDown={onKeyDown}
        className="flex h-[92dvh] w-[96vw] max-w-5xl flex-col gap-3 bg-background p-4 sm:max-w-5xl"
      >
        <DialogTitle className="truncate pr-8 font-serif text-lg font-normal">{title}</DialogTitle>
        <DialogDescription className="sr-only">
          Dùng phím mũi tên trái và phải để chuyển hình, phím Escape để đóng.
        </DialogDescription>
        <div className="min-h-0 flex-1 overflow-auto border border-foreground/15 bg-secondary p-2 sm:p-4">
          {item ? (
            <img src={item.src} alt={item.label} className="mx-auto h-auto w-full max-w-3xl bg-card" />
          ) : null}
        </div>
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Hình trước"
            className="flex size-11 shrink-0 items-center justify-center border border-foreground/40 transition-colors hover:bg-foreground hover:text-background"
          >
            <ChevronLeft className="size-4" aria-hidden />
          </button>
          <p className="min-w-0 text-center text-sm" aria-live="polite">
            <span className="block truncate">{item?.label}</span>
            <span className="mt-0.5 block text-xs tabular-nums text-muted-foreground">
              {(index ?? 0) + 1} / {items.length} · Phím ← / → để chuyển
            </span>
          </p>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Hình sau"
            className="flex size-11 shrink-0 items-center justify-center border border-foreground/40 transition-colors hover:bg-foreground hover:text-background"
          >
            <ChevronRight className="size-4" aria-hidden />
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** Thumbnails that open full size. */
export function Gallery({
  items,
  title,
  variant,
}: {
  items: ViewerItem[];
  title: string;
  variant: "pages" | "figures";
}) {
  const [index, setIndex] = useState<number | null>(null);
  const pages = variant === "pages";

  return (
    <>
      <ul
        className={
          pages
            ? "grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5"
            : "grid gap-x-6 gap-y-8 sm:grid-cols-2"
        }
      >
        {items.map((item, i) => (
          <li key={item.src}>
            <button type="button" onClick={() => setIndex(i)} className="group block w-full text-left">
              <span
                className={`relative block overflow-hidden border border-foreground/15 bg-card ${
                  pages ? "aspect-[210/297]" : "flex aspect-[16/10] items-center justify-center bg-secondary p-3"
                }`}
              >
                <img
                  src={item.src}
                  alt={item.label}
                  loading="lazy"
                  decoding="async"
                  className={`transition-transform duration-500 group-hover:scale-[1.02] ${
                    pages ? "size-full object-cover object-top" : "max-h-full max-w-full object-contain"
                  }`}
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-2 bottom-2 flex items-center gap-1 border border-foreground/20 bg-background/90 px-1.5 py-0.5 text-[0.62rem] text-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <Maximize2 className="size-3" /> Phóng to
                </span>
              </span>
              <span className="mt-2 flex items-baseline gap-2 text-xs text-muted-foreground group-hover:text-foreground">
                {!pages ? (
                  <span className="eyebrow shrink-0 tabular-nums text-[0.6rem] text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                ) : null}
                <span>{item.label}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Viewer items={items} title={title} index={index} onIndexChange={setIndex} />
    </>
  );
}
