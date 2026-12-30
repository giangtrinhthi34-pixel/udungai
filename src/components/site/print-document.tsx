import { Download, Printer } from "lucide-react";

import { FeatureBlock } from "@/components/site/feature-blocks";
import { ProjectCover } from "@/components/site/project-cover";
import { categories, projects } from "@/data/projects";
import {
  bai2HarvardRefs,
  bai6PolicyAlignment,
  bai6PolicyReferences,
  phuYenPhotoGallery,
} from "@/data/research-supplements";
import { intro, keywords, owner } from "@/data/site";
import { reflectionLead, reflections, skills } from "@/data/skills";
import type { Block, Project } from "@/data/types";
import { asset } from "@/lib/assets";
import { portfolioPdfUrl } from "@/lib/portfolio-pdf";

function PrintBlock({ title, block }: { title: string; block: Block }) {
  return (
    <div className="grid break-inside-avoid grid-cols-[minmax(0,1fr)] gap-2 border-t py-3.5 sm:grid-cols-[10.5rem_minmax(0,1fr)] sm:gap-6 print:grid-cols-[10.5rem_minmax(0,1fr)]">
      <div>
        <h4 className="font-serif text-lg leading-tight">{title}</h4>
      </div>
      <div className="text-sm leading-relaxed">
        {block.text ? <p>{block.text}</p> : null}
        {block.items ? (
          <ul className="list-disc space-y-1 pl-4">
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}

function PrintInfographicPage({
  eyebrow,
  title,
  svgPath,
  alt,
  caption,
}: {
  eyebrow: string;
  title: string;
  svgPath: string;
  alt: string;
  caption: string;
}) {
  return (
    <section className="break-before-page pt-10 print:pt-0">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-foreground/30 pb-2">
        <div>
          <p className="eyebrow text-primary">{eyebrow}</p>
          <h3 className="mt-1 font-serif text-2xl">{title}</h3>
        </div>
        <a
          href={svgPath}
          download
          className="text-xs text-primary underline underline-offset-4 hover:text-foreground print:hidden"
        >
          Tải SVG
        </a>
      </div>
      <figure className="break-inside-avoid">
        <div className="border border-foreground/20 bg-card p-2">
          <img
            src={svgPath}
            alt={alt}
            className="mx-auto block h-auto max-h-[228mm] w-auto max-w-full object-contain"
          />
        </div>
        <figcaption className="mt-2.5 text-center text-xs italic text-muted-foreground">{caption}</figcaption>
      </figure>
    </section>
  );
}

function PrintProject({ project }: { project: Project }) {
  return (
    <>
      <section className="break-before-page pt-12 print:pt-0">
        <div className="grid grid-cols-[minmax(0,1fr)_6.5rem] items-start gap-6 print:grid-cols-[minmax(0,1fr)_6rem]">
          <div>
            <p className="eyebrow text-primary">
              {categories[project.category].letter}. {categories[project.category].name} · {project.code}
            </p>
            <h3 className="mt-2 text-3xl leading-[1.16] md:text-4xl print:text-3xl">{project.title}</h3>
            <p className="mt-2.5 font-serif text-base leading-relaxed italic md:text-lg">{project.summary}</p>
            {project.date ? <p className="mt-1.5 text-xs text-muted-foreground">{project.date}</p> : null}
          </div>
          <ProjectCover project={project} priority />
        </div>

        <div className="mt-5">
          <PrintBlock title="Giới thiệu" block={project.intro} />
          <PrintBlock title="Mục tiêu" block={project.objectives} />
          <PrintBlock title="Quá trình thực hiện" block={project.process} />
          {project.tools.source !== "missing" ? <PrintBlock title="Công cụ sử dụng" block={project.tools} /> : null}
          {project.slug !== "mang-xa-hoi-sinh-vien" && project.slug !== "bai-6" && project.features.length ? (
            <div className="space-y-5 border-t py-4">
              {project.features.map((feature) => (
                <div key={feature.title} className="break-inside-avoid">
                  <FeatureBlock feature={feature} />
                </div>
              ))}
            </div>
          ) : null}
          <PrintBlock title="Sản phẩm & kết quả" block={project.product} />
          {project.pages ? (
            <div className="grid grid-cols-[minmax(0,1fr)] gap-2 border-t py-3 text-xs sm:grid-cols-[10.5rem_minmax(0,1fr)] sm:gap-6 print:hidden">
              <span className="eyebrow self-center text-muted-foreground">Tệp đính kèm</span>
              <div className="space-y-1.5">
                <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="font-medium text-foreground">Báo cáo ({project.pages} tr.):</span>
                  <a
                    href={asset(`${project.slug}.pdf`)}
                    target="_blank"
                    rel="noreferrer"
                    className="text-primary underline underline-offset-4 hover:text-foreground"
                  >
                    Mở PDF
                  </a>
                  <a
                    href={asset(`${project.slug}.pdf`)}
                    download={`${project.slug}.pdf`}
                    className="text-primary underline underline-offset-4 hover:text-foreground"
                  >
                    Tải PDF
                  </a>
                  <a
                    href={asset(`${project.slug}.docx`)}
                    download={`${project.slug}.docx`}
                    className="text-primary underline underline-offset-4 hover:text-foreground"
                  >
                    Tải Word
                  </a>
                </p>
                {project.extraDocuments?.map((extra) => (
                  <p key={extra.slug} className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <span className="font-medium text-foreground">Tài liệu bổ trợ ({extra.pages} tr.):</span>
                    <a
                      href={asset(`${extra.slug}.pdf`)}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary underline underline-offset-4 hover:text-foreground"
                    >
                      Mở PDF
                    </a>
                    <a
                      href={asset(`${extra.slug}.pdf`)}
                      download={`${extra.slug}.pdf`}
                      className="text-primary underline underline-offset-4 hover:text-foreground"
                    >
                      Tải PDF
                    </a>
                    <a
                      href={asset(`${extra.slug}.docx`)}
                      download={`${extra.slug}.docx`}
                      className="text-primary underline underline-offset-4 hover:text-foreground"
                    >
                      Tải Word
                    </a>
                  </p>
                ))}
              </div>
            </div>
          ) : null}
          {project.slug === "mang-xa-hoi-sinh-vien" && project.caveat ? (
            <p className="border-t py-3 text-xs leading-relaxed text-muted-foreground">{project.caveat}</p>
          ) : null}
          {project.slug === "mang-xa-hoi-sinh-vien" && project.features.length ? (
            <div className="space-y-5 border-t py-4">
              {project.features.map((feature) => (
                <div key={feature.title} className="break-inside-avoid">
                  <FeatureBlock feature={feature} />
                </div>
              ))}
            </div>
          ) : null}
          {project.proposedPrinciples?.length ? (
            <PrintBlock
              title="6 nguyên tắc cá nhân"
              block={{ source: "proposed", items: project.proposedPrinciples }}
            />
          ) : null}
          {project.slug === "bai-6" && project.features.length ? (
            <div className="space-y-5 border-t py-4">
              {project.features.map((feature) => (
                <div key={feature.title} className="break-inside-avoid">
                  <FeatureBlock feature={feature} />
                </div>
              ))}
            </div>
          ) : null}
          <PrintBlock title="Phản tư" block={project.reflection} />
          <PrintBlock title="Điều học được" block={project.outcomes} />
        </div>
      </section>

      {project.slug === "danh-gia-nguon-thong-tin" ? (
        <section className="break-before-page pt-10 print:pt-0">
          <p className="eyebrow text-primary">Phụ lục Bài 2 · Chuẩn trích dẫn Harvard</p>
          <h3 className="mt-1 font-serif text-2xl">Danh mục tham khảo chuẩn Harvard (11 nguồn)</h3>
          <ol className="mt-4 divide-y border-y border-foreground/30 text-xs">
            {bai2HarvardRefs.map((ref) => (
              <li key={ref.index} className="break-inside-avoid py-2.5">
                <p className="font-medium text-primary">
                  Nguồn {String(ref.index).padStart(2, "0")} · {ref.statusLabel}
                </p>
                <p className="mt-0.5 font-serif text-[13px] leading-snug">{ref.harvard}</p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">{ref.note}</p>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {project.slug === "sang-tao-voi-ai-tao-sinh" ? (
        <PrintInfographicPage
          eyebrow="Phụ lục Bài 5 · Infographic"
          title="Bảng màu hoài niệm trong điện ảnh Việt Nam"
          svgPath="/infographics/bai-5-bang-mau-dien-anh-viet.svg"
          alt="Infographic bảng màu hoài niệm điện ảnh Việt Nam"
          caption="A Journey of Learning · Khảo lược thị giác điện ảnh Việt Nam."
        />
      ) : null}

      {project.slug === "bai-6" ? (
        <>
          <PrintInfographicPage
            eyebrow="Phụ lục Bài 6 · Infographic"
            title="Sử dụng AI có trách nhiệm trong học thuật – Hỗ trợ tư duy, không thay thế tư duy"
            svgPath="/infographics/bai-6-ai-co-trach-nhiem.svg"
            alt="Infographic sử dụng AI có trách nhiệm trong học thuật"
            caption="A Journey of Learning · ĐHQGHN / VNU-USSH · UNESCO (2023)."
          />
          <section className="break-before-page pt-10 print:pt-0">
            <p className="eyebrow text-primary">Phụ lục Bài 6 · Tài liệu tham khảo</p>
            <h3 className="mt-1 font-serif text-2xl">Đối chiếu khung năng lực, học phần &amp; hướng dẫn AI</h3>
            <ul className="mt-4 space-y-2.5 text-xs">
              {bai6PolicyReferences.map((p) => (
                <li key={p.organization} className="break-inside-avoid border-t pt-2.5">
                  <p className="font-medium">
                    {p.organization} <span className="font-normal text-muted-foreground">· {p.docType}</span>
                  </p>
                  <p className="font-serif text-sm">{p.document}</p>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] text-primary underline underline-offset-4 hover:text-foreground"
                  >
                    {p.url}
                  </a>
                </li>
              ))}
            </ul>
            <table className="mt-6 w-full border-collapse text-left text-[11px]">
              <thead>
                <tr className="border-y border-foreground/50">
                  <th className="py-2 pr-2 font-medium">Nguyên tắc</th>
                  <th className="py-2 pr-2 font-medium">ĐHQGHN / VNU-USSH</th>
                  <th className="py-2 font-medium">UNESCO (2023)</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {bai6PolicyAlignment.map((row) => (
                  <tr key={row.principle} className="align-top">
                    <td className="py-2 pr-2 font-medium">{row.principle}</td>
                    <td className="py-2 pr-2 text-muted-foreground">{row.vnuAlignment}</td>
                    <td className="py-2 text-muted-foreground">{row.unescoAlignment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      ) : null}

      {project.slug === "phu-yen-da-phuong-tien" ? (
        <section className="break-before-page pt-10 print:pt-0">
          <div className="mb-6 border-b border-foreground/30 pb-2">
            <p className="eyebrow text-primary">Phụ lục Mở rộng 1 · Hình ảnh cảnh quan</p>
            <h3 className="mt-1 font-serif text-2xl">Ba dấu ấn cảnh quan Phú Yên</h3>
          </div>
          <div className="space-y-6">
            {phuYenPhotoGallery.map((photo, index) => (
              <figure
                key={photo.id}
                className="grid break-inside-avoid grid-cols-[minmax(0,1fr)] gap-4 border-b pb-5 sm:grid-cols-[17rem_minmax(0,1fr)] print:grid-cols-[16rem_minmax(0,1fr)]"
              >
                <img
                  src={photo.src}
                  alt={`${photo.title}, ${photo.location}`}
                  width={photo.width}
                  height={photo.height}
                  className="aspect-[4/3] w-full border border-foreground/15 object-cover"
                />
                <figcaption className="flex flex-col justify-center">
                  <p className="eyebrow text-primary">
                    0{index + 1} · {photo.location}
                  </p>
                  <h4 className="mt-1 font-serif text-xl">{photo.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{photo.caption}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{photo.credit} · Wikimedia Commons</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}

export function PrintDocument() {
  const button =
    "inline-flex min-h-11 items-center gap-2 border border-foreground px-5 text-sm font-normal transition-colors hover:bg-accent";
  const coreProjects = projects.filter((p) => p.category === "academic");
  const extendedProjects = projects.filter((p) => p.category === "extended");

  return (
    <div className="shell max-w-4xl! print:max-w-none! print:px-0">
      <div className="flex flex-wrap items-center gap-3 pt-8 print:hidden">
        {portfolioPdfUrl ? (
          <a href={portfolioPdfUrl} download="portfolio-trinh-thi-thuy-linh.pdf" className={button}>
            <Download className="size-4" aria-hidden /> Tải file PDF
          </a>
        ) : null}
        <button type="button" onClick={() => window.print()} className={button}>
          <Printer className="size-4" aria-hidden /> In / Lưu PDF khổ A4
        </button>
        <p className="w-full text-xs text-muted-foreground print:hidden">
          {portfolioPdfUrl
            ? "Có thể tải tệp PDF xuất sẵn hoặc in trực tiếp trang này ra khổ A4."
            : "Trong hộp thoại in: chọn khổ giấy A4, tắt Headers & Footers và bật “Background graphics” để giữ đúng bảng màu #F7F5F0 và #2F4538."}
        </p>
      </div>

      {/* Trang bìa A4 */}
      <section className="flex min-h-[68vh] flex-col justify-between border-b border-foreground/20 py-14 print:min-h-[260mm] print:border-b-0 print:py-8">
        <div>
          <p className="eyebrow border-b border-foreground pb-3">{owner.school}</p>
          <p className="mt-2 text-xs text-muted-foreground">
            {owner.faculty} · {owner.field}
          </p>
        </div>

        <div className="my-12">
          <p className="eyebrow text-primary">Digital Portfolio · Editorial Minimalist</p>
          <h1 className="mt-4 text-6xl leading-[1.06] md:text-8xl print:text-[6.2rem]">
            A Journey <em className="text-primary">of</em> Learning
          </h1>
          <p className="mt-6 max-w-lg font-serif text-xl italic text-muted-foreground">
            Tổng hợp 6 bài tập học phần và 2 dự án mở rộng về công nghệ số và trí tuệ nhân tạo.
          </p>
        </div>

        <div className="grid gap-4 border-t border-foreground pt-4 sm:grid-cols-2">
          <div>
            <p className="eyebrow text-muted-foreground">Sinh viên thực hiện</p>
            <p className="mt-1 font-serif text-2xl">{owner.name}</p>
          </div>
          <div className="sm:text-right">
            <p className="eyebrow text-muted-foreground">Học phần</p>
            <p className="mt-1 text-sm">{owner.course}</p>
            <p className="text-xs text-muted-foreground">GV: {owner.lecturer}</p>
          </div>
        </div>
      </section>

      {/* Mở đầu & Mục lục */}
      <section className="break-before-page pt-12 print:pt-0">
        <p className="eyebrow text-primary">Mục lục</p>
        <h2 className="mt-2 text-4xl">Mở đầu &amp; Mục lục</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed">{intro}</p>

        <ul className="mt-6 grid gap-3 sm:grid-cols-3">
          {keywords.map((k) => (
            <li key={k.word} className="border-t border-foreground/30 pt-2.5">
              <span className="font-serif text-lg italic text-primary">{k.word}</span>
              <p className="mt-0.5 text-xs text-muted-foreground">{k.note}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 space-y-6">
          <div>
            <p className="eyebrow mb-2 text-muted-foreground">Phần A — 6 hồ sơ cốt lõi</p>
            <ol className="divide-y border-y border-foreground/25 text-sm">
              {coreProjects.map((p) => (
                <li key={p.slug} className="grid grid-cols-[6rem_minmax(0,1fr)_auto] gap-3 py-2">
                  <span className="font-serif italic text-primary">{p.code}</span>
                  <span>
                    {p.title}
                    {p.journeyLabel && p.journeyLabel !== p.title ? ` — ${p.journeyLabel}` : ""}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {p.pages
                      ? `${p.pages}${p.extraDocuments?.length ? ` + ${p.extraDocuments.reduce((sum, d) => sum + d.pages, 0)}` : ""} tr.`
                      : "Tình huống"}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <p className="eyebrow mb-2 text-muted-foreground">Phần B — Dự án mở rộng</p>
            <ol className="divide-y border-y border-foreground/25 text-sm">
              {extendedProjects.map((p) => (
                <li key={p.slug} className="grid grid-cols-[6rem_minmax(0,1fr)_auto] gap-3 py-2">
                  <span className="font-serif italic text-primary">{p.code}</span>
                  <span>{p.title}</span>
                  <span className="text-xs text-muted-foreground">{p.pages} tr.</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <p className="eyebrow mb-2 text-muted-foreground">Phần C — Phụ lục &amp; Tổng kết</p>
            <ul className="divide-y border-y border-foreground/25 text-sm">
              <li className="py-2">Phụ lục Bài 2 — Danh mục tham khảo chuẩn Harvard (11 nguồn)</li>
              <li className="py-2">Phụ lục Bài 5 — Infographic bảng màu điện ảnh Việt Nam</li>
              <li className="py-2">Phụ lục Bài 6 — Infographic &amp; đối chiếu khung năng lực AI</li>
              <li className="py-2">Phụ lục Mở rộng 1 — Ba dấu ấn cảnh quan Phú Yên</li>
              <li className="py-2">Kỹ năng đã học, Phản tư học tập &amp; Lời kết</li>
            </ul>
          </div>
        </div>
      </section>

      {projects.map((project) => (
        <PrintProject key={project.slug} project={project} />
      ))}

      {/* Kỹ năng */}
      <section className="break-before-page pt-12 print:pt-0">
        <p className="eyebrow text-primary">Phần C · Tổng kết</p>
        <h2 className="mt-2 text-4xl">Kỹ năng đã học</h2>
        <div className="mt-6">
          {skills.map((skill) => (
            <div key={skill.name} className="break-inside-avoid border-t py-5">
              <h3 className="text-2xl">
                {skill.name} <span className="text-base italic text-muted-foreground">— {skill.vietnamese}</span>
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed">{skill.description}</p>
              <p className="mt-2 text-sm">
                <strong className="font-medium">Liên hệ bài tập:</strong>{" "}
                {skill.evidence
                  .map((e) => `${projects.find((p) => p.slug === e.slug)?.code ?? ""}: ${e.detail}`)
                  .join("; ")}
                .
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                <strong className="font-medium text-foreground">Khó khăn:</strong> {skill.challenge} ·{" "}
                <strong className="font-medium text-foreground">Khắc phục:</strong> {skill.fix} ·{" "}
                <strong className="font-medium text-foreground">Cải thiện:</strong> {skill.next}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Phản tư & Lời kết */}
      <section className="break-before-page pt-12 print:pt-0">
        <p className="eyebrow text-primary">Phần kết</p>
        <h2 className="mt-2 text-4xl">Phản tư học tập</h2>
        <p className="mt-4 font-serif text-2xl italic">{reflectionLead}</p>
        <div className="mt-6">
          {reflections.map((r) => (
            <PrintBlock key={r.title} title={r.title} block={r.block} />
          ))}
        </div>
        <div className="mt-12 break-inside-avoid border-t border-foreground pt-5">
          <h2 className="text-3xl">Lời kết</h2>
          <p className="mt-2 font-medium">{owner.name}</p>
          <p className="text-sm text-muted-foreground">
            {owner.faculty}, {owner.school} · {owner.field}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Học phần: {owner.course} (GV: {owner.lecturer}).
          </p>
          <p className="mt-3 font-serif italic">Cảm ơn bạn đã dành thời gian đi qua hành trình này.</p>
        </div>
      </section>
    </div>
  );
}
