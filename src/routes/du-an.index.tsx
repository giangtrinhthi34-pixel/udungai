import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

import { ProjectCover } from "@/components/site/project-cover";
import { categories, projectsIn } from "@/data/projects";
import { phuYenPhotoGallery } from "@/data/research-supplements";
import { pageHead } from "@/data/site";
import type { Category } from "@/data/types";

export const Route = createFileRoute("/du-an/")({
  head: () =>
    pageHead(
      "Dự án — My Digital Portfolio | Trịnh Thị Thùy Linh",
      "6 hồ sơ cốt lõi và 2 dự án mở rộng trong học phần Nhập môn Công nghệ số và Trí tuệ nhân tạo.",
    ),
  component: ProjectsPage,
});

type TierFilter = "all" | "academic" | "extended";

function tabClass(active: boolean) {
  return `min-h-10 border px-4 text-xs tracking-wide transition-colors ${
    active
      ? "border-foreground bg-foreground text-background"
      : "border-foreground/25 bg-transparent text-foreground hover:border-foreground"
  }`;
}

function CategoryHeading({ category, titleOverride }: { category: Category; titleOverride?: string }) {
  const { letter, name, description } = categories[category];
  return (
    <div className="grid gap-4 md:grid-cols-12 md:items-end">
      <h2 className="flex items-baseline gap-4 text-3xl leading-[1.15] md:col-span-7 md:text-5xl">
        <span className="text-primary italic">{letter}.</span>
        {titleOverride ?? name}
      </h2>
      <p className="text-sm text-muted-foreground md:col-span-4 md:col-start-9">{description}</p>
    </div>
  );
}

function ProjectsPage() {
  const [filter, setFilter] = useState<TierFilter>("all");
  const coreProjects = projectsIn("academic");
  const extendedProjects = projectsIn("extended");
  const phuYen = extendedProjects[0];
  const survey = extendedProjects[1];

  const showCore = filter === "all" || filter === "academic";
  const showExtended = filter === "all" || filter === "extended";

  return (
    <>
      <section className="shell pt-12 md:pt-20">
        <p className="eyebrow rise text-muted-foreground">Cấu trúc 2 tầng · Hồ sơ dự án</p>
        <h1 className="rise mt-3 text-5xl leading-[1.08] md:text-8xl">Dự án</h1>
        <p className="mt-8 max-w-2xl font-serif text-xl leading-relaxed italic">
          Tổng hợp 6 hồ sơ cốt lõi của học phần và 2 dự án mở rộng về kể chuyện đa phương tiện, phân tích dữ liệu xã
          hội.
        </p>

        <div
          className="mt-10 flex flex-wrap gap-2 border-t border-foreground/20 pt-6"
          role="tablist"
          aria-label="Lọc tầng dự án"
        >
          <button
            type="button"
            role="tab"
            aria-selected={filter === "all"}
            onClick={() => setFilter("all")}
            className={tabClass(filter === "all")}
          >
            Tất cả (8)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "academic"}
            onClick={() => setFilter("academic")}
            className={tabClass(filter === "academic")}
          >
            Tầng A — 6 hồ sơ cốt lõi
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "extended"}
            onClick={() => setFilter("extended")}
            className={tabClass(filter === "extended")}
          >
            Tầng B — 2 dự án mở rộng
          </button>
        </div>
      </section>

      {showCore ? (
        <section id="hoc-phan" className="shell mt-14 md:mt-20">
          <CategoryHeading category="academic" titleOverride="Tầng A — 6 hồ sơ cốt lõi" />
          <ol className="mt-10 grid gap-x-8 gap-y-10 border-t border-foreground pt-10 md:grid-cols-2">
            {coreProjects.map((project, index) => (
              <li key={project.slug} className="border-b pb-8">
                <Link
                  to="/du-an/$slug"
                  params={{ slug: project.slug }}
                  className="group grid grid-cols-[5.5rem_minmax(0,1fr)] gap-5 sm:grid-cols-[7.5rem_minmax(0,1fr)]"
                >
                  <div>
                    <ProjectCover project={project} />
                  </div>
                  <div className="flex min-w-0 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <p className="eyebrow tabular-nums text-primary">
                        0{index + 1} · {project.code} · {project.theme}
                      </p>
                      <ArrowUpRight
                        className="size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </div>
                    <h3 className="mt-2 text-2xl leading-[1.2] group-hover:italic md:text-3xl">{project.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {project.profileNote ?? project.summary}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {showExtended ? (
        <section id="mo-rong" className="mt-20 border-t border-foreground bg-secondary py-20 md:mt-28 md:py-24">
          <div className="shell">
            <div className="mb-10 flex items-center gap-4">
              <span className="h-px flex-1 bg-foreground/30" aria-hidden />
              <span className="eyebrow text-muted-foreground">Mở rộng</span>
              <span className="h-px flex-1 bg-foreground/30" aria-hidden />
            </div>
            <CategoryHeading category="extended" titleOverride="Tầng B — Dự án mở rộng" />

            <div className="mt-12 space-y-10">
              {phuYen ? (
                <Link
                  to="/du-an/$slug"
                  params={{ slug: phuYen.slug }}
                  className="group grid gap-8 border border-foreground/25 bg-card p-6 transition-colors hover:border-foreground md:grid-cols-12 md:p-10"
                >
                  <div className="w-2/3 max-w-[14rem] md:col-span-3 md:w-full md:max-w-none">
                    <ProjectCover project={phuYen} />
                  </div>
                  <div className="flex min-w-0 flex-col justify-between md:col-span-9">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <p className="eyebrow text-primary">Mở rộng 01 · Dự án nổi bật · {phuYen.date}</p>
                        <ArrowUpRight
                          className="size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden
                        />
                      </div>
                      <h3 className="mt-2 text-3xl leading-[1.18] group-hover:italic md:text-4xl">{phuYen.title}</h3>
                      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">{phuYen.summary}</p>
                    </div>
                    <div className="mt-6 grid grid-cols-3 gap-3 border-t border-foreground/15 pt-5">
                      {phuYenPhotoGallery.map((photo) => (
                        <div key={photo.id} className="overflow-hidden border border-foreground/15 bg-background">
                          <img
                            src={photo.src}
                            alt={`${photo.title}, ${photo.location}`}
                            width={photo.width}
                            height={photo.height}
                            loading="lazy"
                            decoding="async"
                            className="aspect-[4/3] w-full object-cover"
                          />
                          <p className="truncate px-2 py-1 text-[0.68rem] text-muted-foreground">{photo.title}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Link>
              ) : null}

              {survey ? (
                <Link
                  to="/du-an/$slug"
                  params={{ slug: survey.slug }}
                  className="group grid gap-6 border border-foreground/20 bg-card p-6 transition-colors hover:border-foreground md:grid-cols-12 md:p-8"
                >
                  <div className="w-2/3 max-w-[11rem] md:col-span-2 md:w-full md:max-w-none">
                    <ProjectCover project={survey} />
                  </div>
                  <div className="min-w-0 md:col-span-10">
                    <div className="flex items-start justify-between gap-4">
                      <p className="eyebrow text-primary">Mở rộng 02 · {survey.date}</p>
                      <ArrowUpRight
                        className="size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </div>
                    <h3 className="mt-2 text-2xl leading-[1.2] group-hover:italic md:text-3xl">{survey.title}</h3>
                    <p className="mt-3 max-w-2xl text-sm text-muted-foreground">{survey.summary}</p>
                  </div>
                </Link>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}
      <div className={showExtended ? "-mb-24 md:-mb-36" : ""} />
    </>
  );
}
