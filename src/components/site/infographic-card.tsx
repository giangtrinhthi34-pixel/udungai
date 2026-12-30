import { Download, Expand, ImageDown, X } from "lucide-react";
import { useEffect, useState } from "react";

type InfographicCardProps = {
  id?: string;
  eyebrow: string;
  title: string;
  svgPath: string;
  downloadName: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  note?: string;
};

/** Displays a vector SVG infographic with an in-page zoom viewer plus SVG & PNG download buttons. */
export function InfographicCard({
  id,
  eyebrow,
  title,
  svgPath,
  downloadName,
  width,
  height,
  alt,
  caption,
  note,
}: InfographicCardProps) {
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    if (!zoomOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setZoomOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomOpen]);

  async function handleDownloadPng() {
    setExporting(true);
    setExportError(null);
    try {
      const response = await fetch(svgPath);
      if (!response.ok) throw new Error("Không tải được tệp SVG.");
      const svgText = await response.text();
      const svgBlob = new Blob([svgText], { type: "image/svg+xml;charset=utf-8" });
      const blobUrl = URL.createObjectURL(svgBlob);

      try {
        const img = new Image();
        await new Promise<void>((resolve, reject) => {
          img.addEventListener("load", () => resolve(), { once: true });
          img.addEventListener("error", () => reject(new Error("Không thể kết xuất ảnh PNG.")), { once: true });
          img.src = blobUrl;
        });

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Trình duyệt không hỗ trợ xuất PNG.");
        ctx.fillStyle = "#F7F5F0";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        const pngUrl = canvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.href = pngUrl;
        link.download = `${downloadName}.png`;
        document.body.append(link);
        link.click();
        link.remove();
      } finally {
        URL.revokeObjectURL(blobUrl);
      }
    } catch {
      setExportError("Không xuất được PNG trực tiếp trên trình duyệt này. Bạn có thể tải bản SVG.");
    } finally {
      setExporting(false);
    }
  }

  const actionClass =
    "inline-flex min-h-10 items-center gap-2 border border-foreground/40 bg-background px-3.5 text-xs font-normal transition-colors hover:border-foreground hover:bg-secondary";

  return (
    <figure id={id} className="break-inside-avoid space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-primary">{eyebrow}</p>
          <h3 className="mt-1.5 font-serif text-2xl leading-[1.2] md:text-3xl">{title}</h3>
        </div>
        <div className="flex flex-wrap gap-2 print:hidden">
          <button type="button" onClick={() => setZoomOpen(true)} className={actionClass}>
            <Expand className="size-3.5" aria-hidden /> Mở lớn
          </button>
          <a href={svgPath} download={`${downloadName}.svg`} className={actionClass}>
            <Download className="size-3.5" aria-hidden /> Tải SVG
          </a>
          <button
            type="button"
            onClick={() => void handleDownloadPng()}
            disabled={exporting}
            className={actionClass}
          >
            <ImageDown className="size-3.5" aria-hidden /> {exporting ? "Đang xuất…" : "Tải PNG"}
          </button>
        </div>
      </div>

      {exportError ? <p className="text-xs text-destructive print:hidden">{exportError}</p> : null}

      <button
        type="button"
        onClick={() => setZoomOpen(true)}
        className="group relative block w-full overflow-hidden border border-foreground/15 bg-card text-left print:pointer-events-none"
        aria-label={`Phóng to infographic: ${title}`}
      >
        <img
          src={svgPath}
          alt={alt}
          width={width}
          height={height}
          className="block h-auto w-full"
          loading="lazy"
        />
        <span className="absolute right-3 bottom-3 bg-foreground/85 px-2.5 py-1 text-[11px] text-background opacity-90 transition-opacity group-hover:opacity-100 print:hidden">
          Nhấn để mở lớn
        </span>
      </button>

      <figcaption className="space-y-1 text-xs leading-relaxed text-muted-foreground">
        <p>{caption}</p>
        {note ? <p className="italic">{note}</p> : null}
      </figcaption>

      {zoomOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-50 flex flex-col bg-foreground/92 p-4 md:p-6 print:hidden"
        >
          <button
            type="button"
            aria-label="Đóng cửa sổ phóng to"
            onClick={() => setZoomOpen(false)}
            className="absolute inset-0 cursor-default"
          />
          <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-4 pb-3 text-background">
            <p className="truncate font-serif text-lg">{title}</p>
            <div className="flex shrink-0 items-center gap-2">
              <a
                href={svgPath}
                download={`${downloadName}.svg`}
                className="inline-flex min-h-9 items-center gap-1.5 border border-background/40 px-3 text-xs text-background hover:bg-background/15"
              >
                <Download className="size-3.5" aria-hidden /> SVG
              </a>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                className="inline-flex min-h-9 items-center gap-1.5 bg-background px-3 text-xs text-foreground hover:bg-secondary"
              >
                <X className="size-3.5" aria-hidden /> Đóng (ESC)
              </button>
            </div>
          </div>
          <div className="relative z-10 mx-auto min-h-0 w-full max-w-6xl flex-1 overflow-auto bg-background p-2 md:p-4">
            <img
              src={svgPath}
              alt={alt}
              width={width}
              height={height}
              className="mx-auto block h-auto w-full max-w-[1100px]"
            />
          </div>
        </div>
      ) : null}
    </figure>
  );
}
