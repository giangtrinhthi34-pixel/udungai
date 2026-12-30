import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Download, ExternalLink, FileText } from "lucide-react";
import type { ReactNode } from "react";

import { Bai6InfographicBlueprint } from "@/components/site/bai-6-infographic";
import { FeatureBlock } from "@/components/site/feature-blocks";
import { Gallery } from "@/components/site/image-viewer";
import { ProjectCover } from "@/components/site/project-cover";
import {
  Bai2HarvardAudit,
  Bai5VisualInfographicSection,
  Bai6PolicySection,
  PhuYenCampaignInfographicSection,
} from "@/components/site/research-sections";
import { categories, findProject, projects } from "@/data/projects";
import { pageHead } from "@/data/site";
import type { Block, Project } from "@/data/types";
import { asset, pageImage } from "@/lib/assets";

export const Route = createFileRoute("/du-an/$slug")({
  loader: ({ params }) => {
    const project = findProject(params.slug);
    if (!project) throw notFound();
    return { slug: project.slug };
  },
  head: ({ params }) => {
    const project = findProject(params.slug);
    return project
      ? pageHead(`${project.code}: ${project.title} — Thùy Linh`, project.summary)
      : { meta: [{ title: "Không tìm thấy dự án" }, { name: "robots", content: "noindex" }] };
  },
  component: ProjectPage,
  notFoundComponent: () => (
    <div className="shell py-32">
      <h1 className="text-4xl">Không tìm thấy dự án</h1>
      <Link to="/du-an" className="mt-6 inline-block underline underline-offset-4">
        Về danh sách dự án
      </Link>
    </div>
  ),
});

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="grid scroll-mt-24 gap-4 border-t py-10 md:grid-cols-12 md:gap-8 md:py-14">
      <div className="md:col-span-3">
        <h2 className="text-2xl leading-[1.2] md:text-3xl">{title}</h2>
      </div>
      <div className="min-w-0 space-y-6 md:col-span-8 md:col-start-5">{children}</div>
    </section>
  );
}

function BlockBody({ block, label }: { block: Block; label?: string }) {
  return (
    <div>
      {label ? <p className="eyebrow mb-2 text-muted-foreground">{label}</p> : null}
      {block.text ? <p className="max-w-2xl leading-relaxed">{block.text}</p> : null}
      {block.items ? (
        <ul className="max-w-2xl">
          {block.items.map((item) => (
            <li key={item} className="border-b py-2.5 leading-relaxed first:pt-0 last:border-b-0">
              {item}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function DocumentGroup({
  slug,
  title,
  pages,
  heading,
  extraNote,
}: {
  slug: string;
  title: string;
  pages: number;
  heading: string;
  extraNote?: string | undefined;
}) {
  const pdf = asset(`${slug}.pdf`);
  const docx = asset(`${slug}.docx`);
  const action =
    "inline-flex min-h-11 items-center gap-2 border border-foreground px-4 text-sm font-normal transition-colors hover:bg-foreground hover:text-background";

  return (
    <div>
      <p className="eyebrow text-muted-foreground">
        {heading} · {pages} trang
      </p>
      <p className="mt-1 font-serif text-xl">{title}</p>
      {extraNote ? (
        <p className="mt-2 border-l-2 border-foreground/25 pl-3 text-xs text-muted-foreground">{extraNote}</p>
      ) : null}
      <div className="mt-4 flex flex-wrap gap-3">
        <a href={pdf} target="_blank" rel="noreferrer" className={action}>
          <FileText className="size-4" aria-hidden /> Mở PDF
        </a>
        <a href={pdf} download={`${slug}.pdf`} className={action}>
          <Download className="size-4" aria-hidden /> Tải PDF
        </a>
        <a href={docx} download={`${slug}.docx`} className={action}>
          <Download className="size-4" aria-hidden /> Tải Word
        </a>
      </div>
      <div className="mt-6">
        <Gallery
          variant="pages"
          title={title}
          items={Array.from({ length: pages }, (_, i) => ({
            src: pageImage(slug, i + 1),
            label: `Trang ${i + 1}`,
          }))}
        />
      </div>
    </div>
  );
}

function Documents({ project }: { project: Project }) {
  return (
    <div className="space-y-12">
      <DocumentGroup
        slug={project.slug}
        title={project.documentTitle ?? project.title}
        pages={project.pages}
        heading="Báo cáo"
      />
      {project.extraDocuments?.map((extra) => (
        <div key={extra.slug} className="border-t pt-10">
          <DocumentGroup
            slug={extra.slug}
            title={extra.title}
            pages={extra.pages}
            heading="Tài liệu bổ trợ"
            extraNote={
              extra.slug === "du-lieu-ca-nhan"
                ? "Cây thư mục DU_LIEU_CA_NHAN và số liệu 176/200 tệp (88%) là ví dụ mô phỏng, không phải dữ liệu cá nhân thực tế."
                : undefined
            }
          />
        </div>
      ))}
    </div>
  );
}

const sectionLinks = [
  { id: "gioi-thieu", label: "Giới thiệu & mục tiêu" },
  { id: "quy-trinh", label: "Quá trình & công cụ" },
  { id: "san-pham", label: "Sản phẩm & kết quả" },
  { id: "phan-tu", label: "Phản tư" },
];

function ProjectPage() {
  const { slug } = Route.useLoaderData();
  const project = findProject(slug);
  if (!project) return null;
  const position = projects.indexOf(project);
  const previous = projects[position - 1];
  const next = projects[position + 1];
  const hasProcessFigures =
    project.slug === "phu-yen-da-phuong-tien" || project.slug === "sang-tao-voi-ai-tao-sinh";
  const showFeaturesInProduct = project.slug === "mang-xa-hoi-sinh-vien";

  return (
    <article key={project.slug}>
      <header className="shell pt-8 md:pt-12">
        <Link to="/du-an" className="inline-flex items-center gap-2 text-sm hover:underline">
          <ArrowLeft className="size-4" aria-hidden /> Tất cả dự án
        </Link>
        <div className="mt-8 grid gap-10 md:grid-cols-12">
          <div className="rise md:col-span-8">
            <p className="eyebrow text-primary">
              {categories[project.category].letter}. {categories[project.category].name} · {project.code}
            </p>
            <h1 className="mt-4 text-4xl leading-[1.12] md:text-6xl">{project.title}</h1>
            <p className="mt-5 max-w-xl font-serif text-xl leading-relaxed italic md:text-2xl">{project.summary}</p>
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-sm">
              <div>
                <dt className="eyebrow text-muted-foreground">Chặng</dt>
                <dd>{project.theme}</dd>
              </div>
              {project.date ? (
                <div>
                  <dt className="eyebrow text-muted-foreground">Thời gian</dt>
                  <dd>{project.date}</dd>
                </div>
              ) : null}
              <div>
                <dt className="eyebrow text-muted-foreground">Tài liệu</dt>
                <dd>
                  {project.pages
                    ? `${project.pages} trang${project.extraDocuments?.length ? ` + ${project.extraDocuments.reduce((sum, d) => sum + d.pages, 0)} trang bổ trợ` : ""}`
                    : "Bài tập tình huống"}
                </dd>
              </div>
            </dl>
          </div>
          <div className="w-1/2 max-w-[14rem] md:col-span-3 md:col-start-10 md:w-full md:max-w-none">
            <ProjectCover project={project} priority />
          </div>
        </div>

        <nav
          aria-label="Mục lục bài tập"
          className="mt-10 flex gap-x-5 gap-y-2 overflow-x-auto border-y border-foreground/20 py-3 text-xs whitespace-nowrap"
        >
          <span className="eyebrow shrink-0 text-muted-foreground">Mục lục:</span>
          {sectionLinks.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="shrink-0 hover:text-primary hover:underline underline-offset-4">
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <div className="shell mt-4">
        <Section id="gioi-thieu" title="Giới thiệu & mục tiêu">
          <BlockBody block={project.intro} />
          <BlockBody block={project.objectives} label="Mục tiêu" />
          <BlockBody block={project.task} label="Yêu cầu chính" />
        </Section>

        <Section id="quy-trinh" title="Quá trình & công cụ">
          <BlockBody block={project.process} />
          {project.tools.source !== "missing" ? <BlockBody block={project.tools} label="Công cụ sử dụng" /> : null}
          {hasProcessFigures && project.figures.length ? (
            <div className="pt-4">
              <p className="eyebrow mb-4 text-muted-foreground">
                Ảnh chụp quá trình thực hiện ({project.figures.length} hình)
              </p>
              <Gallery
                variant="figures"
                title={`Quá trình thực hiện — ${project.title}`}
                items={project.figures.map((f) => ({ src: asset(f.file), label: f.caption }))}
              />
            </div>
          ) : null}
        </Section>

        {project.slug !== "bai-6" && !showFeaturesInProduct && project.features.length ? (
          <div className="space-y-14 border-t py-10 md:py-14">
            {project.features.map((feature) => (
              <FeatureBlock key={feature.title} feature={feature} />
            ))}
          </div>
        ) : null}

        <Section id="san-pham" title="Sản phẩm & kết quả">
          <BlockBody block={project.product} />
          {project.slug === "mang-xa-hoi-sinh-vien" && project.caveat ? (
            <p className="border-l-2 border-foreground/25 pl-3 text-xs leading-relaxed text-muted-foreground">
              {project.caveat}
            </p>
          ) : null}
          {project.pages ? <Documents project={project} /> : null}
          {showFeaturesInProduct && project.features.length ? (
            <div className="space-y-10 pt-4">
              {project.features.map((feature) => (
                <FeatureBlock key={feature.title} feature={feature} />
              ))}
            </div>
          ) : null}
          {!hasProcessFigures && project.figures.length ? (
            <div className="pt-4">
              <p className="eyebrow mb-4 text-muted-foreground">
                Hình ảnh &amp; biểu đồ ({project.figures.length} hình)
              </p>
              <Gallery
                variant="figures"
                title={project.title}
                items={project.figures.map((f) => ({ src: asset(f.file), label: f.caption }))}
              />
            </div>
          ) : null}
          {project.links.length ? (
            <div className="pt-4">
              <p className="eyebrow mb-2 text-muted-foreground">Liên kết tham khảo ({project.links.length})</p>
              <ul>
                {project.links.map((link) => (
                  <li key={link.url} className="border-b">
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between gap-4 py-3 text-sm hover:text-primary hover:underline"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="size-4 shrink-0" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Section>

        {project.slug === "danh-gia-nguon-thong-tin" ? <Bai2HarvardAudit /> : null}
        {project.slug === "sang-tao-voi-ai-tao-sinh" ? <Bai5VisualInfographicSection /> : null}
        {project.slug === "phu-yen-da-phuong-tien" ? <PhuYenCampaignInfographicSection /> : null}
        {project.slug === "bai-6" && project.proposedPrinciples?.length ? (
          <>
            <Bai6InfographicBlueprint principles={project.proposedPrinciples} />
            <Bai6PolicySection />
          </>
        ) : null}

        <Section id="phan-tu" title="Phản tư">
          <BlockBody block={project.reflection} />
          <BlockBody block={project.outcomes} label="Điều học được" />
        </Section>

        <nav aria-label="Dự án khác" className="grid gap-px border-y border-foreground sm:grid-cols-2">
          {previous ? (
            <Link to="/du-an/$slug" params={{ slug: previous.slug }} className="group py-8 pr-6">
              <span className="eyebrow flex items-center gap-2 text-muted-foreground">
                <ArrowLeft className="size-3" aria-hidden /> {previous.code}
              </span>
              <span className="mt-2 block font-serif text-2xl group-hover:italic">{previous.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link to="/du-an/$slug" params={{ slug: next.slug }} className="group py-8 sm:pl-6 sm:text-right">
              <span className="eyebrow flex items-center gap-2 text-muted-foreground sm:justify-end">
                {next.code} <ArrowRight className="size-3" aria-hidden />
              </span>
              <span className="mt-2 block font-serif text-2xl group-hover:italic">{next.title}</span>
            </Link>
          ) : null}
        </nav>
      </div>
    </article>
  );
}
