import { ExternalLink, X } from "lucide-react";
import { useEffect, useState } from "react";

import { InfographicCard } from "@/components/site/infographic-card";
import {
  bai2HarvardRefs,
  bai5FilmReferences,
  bai6PolicyAlignment,
  bai6PolicyReferences,
  phuYenPhotoGallery,
  phuYenVerifiedReferences,
  type PhuYenPhoto,
  type VerificationStatus,
} from "@/data/research-supplements";

function statusTone(status: VerificationStatus) {
  if (status === "verified") return "text-primary font-medium";
  if (status === "blocked") return "text-destructive font-medium";
  return "text-foreground font-medium";
}

export function Bai2HarvardAudit() {
  return (
    <section
      id="harvard-kiem-chung"
      className="scroll-mt-24 border-t py-10 md:py-14"
      aria-labelledby="harvard-audit-heading"
    >
      <div>
        <p className="eyebrow text-primary">Chuẩn trích dẫn Harvard</p>
        <h2 id="harvard-audit-heading" className="mt-2 text-3xl leading-[1.2] md:text-4xl">
          Danh mục tham khảo chuẩn Harvard (11 nguồn)
        </h2>
      </div>

      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Danh mục 11 tài liệu học thuật và nguồn mở về du lịch điện ảnh, định dạng theo chuẩn Harvard.
      </p>

      <ol className="mt-8 divide-y border-y border-foreground/20">
        {bai2HarvardRefs.map((ref) => (
          <li key={ref.index} className="break-inside-avoid py-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <p className="text-xs text-muted-foreground">
                <span className="tabular-nums font-medium text-foreground">Nguồn {String(ref.index).padStart(2, "0")}</span>
                <span aria-hidden> · </span>
                <span className={statusTone(ref.status)}>{ref.statusLabel}</span>
              </p>
              <a
                href={ref.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline underline-offset-4"
              >
                Mở liên kết <ExternalLink className="size-3.5" aria-hidden />
              </a>
            </div>
            <p className="mt-2 font-serif text-base leading-relaxed">{ref.harvard}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{ref.note}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Bai6PolicySection() {
  return (
    <section
      id="chinh-sach-ai"
      className="scroll-mt-24 border-t py-10 md:py-14"
      aria-labelledby="chinh-sach-ai-heading"
    >
      <div>
        <p className="eyebrow text-primary">Tài liệu tham khảo &amp; đối chiếu</p>
        <h2 id="chinh-sach-ai-heading" className="mt-2 text-3xl leading-[1.2] md:text-4xl">
          Khung năng lực, học phần &amp; hướng dẫn sử dụng AI
        </h2>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {bai6PolicyReferences.map((policy) => (
          <article key={policy.organization} className="break-inside-avoid border border-foreground/15 bg-card p-6">
            <p className="eyebrow text-primary">{policy.organization}</p>
            <p className="mt-1 text-xs font-medium text-muted-foreground">{policy.docType}</p>
            <h3 className="mt-2 font-serif text-xl leading-snug">{policy.document}</h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed">
              {policy.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-foreground/10 pt-3 text-xs text-muted-foreground">
              <a
                href={policy.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-primary hover:underline underline-offset-4"
              >
                {policy.url.replace(/^https?:\/\//, "")} <ExternalLink className="size-3" aria-hidden />
              </a>
              <span>{policy.accessNote}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 overflow-x-auto">
        <p className="eyebrow mb-3 text-muted-foreground">Bảng đối chiếu với 6 nguyên tắc cá nhân</p>
        <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-y border-foreground/50 text-xs uppercase tracking-wider text-muted-foreground">
              <th className="py-3 pr-4 font-medium">Nguyên tắc</th>
              <th className="py-3 pr-4 font-medium">ĐHQGHN / VNU-USSH</th>
              <th className="py-3 pr-4 font-medium">UNESCO (2023)</th>
              <th className="py-3 font-medium">Hướng thực hành</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {bai6PolicyAlignment.map((row) => (
              <tr key={row.principle} className="align-top">
                <td className="py-3.5 pr-4 font-medium">{row.principle}</td>
                <td className="py-3.5 pr-4 text-muted-foreground">{row.vnuAlignment}</td>
                <td className="py-3.5 pr-4 text-muted-foreground">{row.unescoAlignment}</td>
                <td className="py-3.5">{row.gapOrAction}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function Bai5VisualInfographicSection() {
  return (
    <section
      id="infographic-minh-hoa"
      className="scroll-mt-24 border-t py-10 md:py-14"
      aria-labelledby="bai5-infographic-heading"
    >
      <div className="mb-8">
        <p className="eyebrow text-primary">Bài 5 · Infographic</p>
        <h2 id="bai5-infographic-heading" className="mt-2 text-3xl leading-[1.2] md:text-4xl">
          Bảng màu hoài niệm trong điện ảnh Việt Nam
        </h2>
      </div>

      <InfographicCard
        eyebrow="Bản đồ họa vector (SVG / PNG)"
        title="Năm tác phẩm tiêu biểu"
        svgPath="/infographics/bai-5-bang-mau-dien-anh-viet.svg"
        downloadName="bai-5-bang-mau-dien-anh-viet"
        width={1200}
        height={1320}
        alt="Infographic bảng màu hoài niệm qua năm bộ phim Việt Nam: Mùi đu đủ xanh (1993), Mùa len trâu (2004), Tôi thấy hoa vàng trên cỏ xanh (2015), Mắt biếc (2019), Người vợ cuối cùng (2023)."
        caption="A Journey of Learning · Khảo lược thị giác điện ảnh Việt Nam."
      />

      <div className="mt-8 border-t pt-6">
        <p className="eyebrow mb-3 text-muted-foreground">Danh mục phim tham khảo</p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {bai5FilmReferences.map((film) => (
            <li key={film.title} className="break-inside-avoid border-t border-foreground/15 pt-3 text-sm">
              <p className="font-serif text-lg">{film.title}</p>
              <p className="text-xs text-primary">
                {film.director} · {film.year}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{film.paletteNote}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function PhuYenCampaignInfographicSection() {
  const [selected, setSelected] = useState<PhuYenPhoto | null>(null);

  useEffect(() => {
    if (!selected) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelected(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section
      id="canh-quan-phu-yen"
      className="scroll-mt-24 border-t py-10 md:py-14"
      aria-labelledby="phuyen-gallery-heading"
    >
      <div className="mb-8">
        <p className="eyebrow text-primary">Mở rộng 1 · Tư liệu ảnh thực tế</p>
        <h2 id="phuyen-gallery-heading" className="mt-2 text-3xl leading-[1.2] md:text-4xl">
          Ba dấu ấn cảnh quan Phú Yên
        </h2>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {phuYenPhotoGallery.map((photo, index) => (
          <figure key={photo.id} className="flex flex-col break-inside-avoid">
            <button
              type="button"
              onClick={() => setSelected(photo)}
              className="group relative block overflow-hidden border border-foreground/15 bg-card text-left"
              aria-label={`Phóng to ảnh ${photo.title}`}
            >
              <img
                src={photo.src}
                alt={`${photo.title}, ${photo.location}`}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
            <figcaption className="mt-4 flex flex-1 flex-col justify-between gap-3">
              <div>
                <p className="eyebrow text-primary">
                  0{index + 1} · {photo.location}
                </p>
                <h3 className="mt-1 font-serif text-2xl leading-snug">{photo.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{photo.caption}</p>
              </div>
              <a
                href={photo.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-center gap-1 text-xs text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
              >
                {photo.credit} <ExternalLink className="size-3" aria-hidden />
              </a>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-10 border-t pt-6">
        <p className="eyebrow mb-3 text-muted-foreground">Nguồn tư liệu &amp; ảnh giấy phép mở</p>
        <ul className="divide-y border-y border-foreground/15 text-sm">
          {phuYenVerifiedReferences.map((item) => (
            <li key={item.url} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3">
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-foreground hover:text-primary hover:underline underline-offset-4"
              >
                <span>{item.label}</span>
                <ExternalLink className="size-3.5 shrink-0" aria-hidden />
              </a>
              <span className="text-xs text-muted-foreground">{item.license}</span>
            </li>
          ))}
        </ul>
      </div>

      {selected ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-50 flex flex-col bg-foreground/92 p-4 md:p-6 print:hidden"
        >
          <button
            type="button"
            aria-label="Đóng cửa sổ phóng to"
            onClick={() => setSelected(null)}
            className="absolute inset-0 cursor-default"
          />
          <div className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between gap-4 pb-3 text-background">
            <div>
              <p className="font-serif text-xl">{selected.title}</p>
              <p className="text-xs opacity-80">
                {selected.location} · {selected.credit}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="inline-flex min-h-9 items-center gap-1.5 bg-background px-3 text-xs text-foreground hover:bg-secondary"
            >
              <X className="size-3.5" aria-hidden /> Đóng (ESC)
            </button>
          </div>
          <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center">
            <img
              src={selected.src}
              alt={`${selected.title}, ${selected.location}`}
              width={selected.width}
              height={selected.height}
              className="max-h-full w-auto max-w-full object-contain"
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}
