import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { ProjectCover } from "@/components/site/project-cover";
import { findProject } from "@/data/projects";
import { phuYenPhotoGallery } from "@/data/research-supplements";

export function PhuYenSpotlight() {
  const project = findProject("phu-yen-da-phuong-tien");
  if (!project) return null;

  return (
    <section
      aria-labelledby="phu-yen-spotlight-heading"
      className="mt-24 border-y border-foreground/20 bg-secondary py-20 md:mt-36 md:py-28"
    >
      <div className="shell">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-foreground/30 pb-4">
          <p className="eyebrow text-primary">Dự án mở rộng · {project.code}</p>
          <p className="eyebrow text-muted-foreground">
            {project.date} · {project.pages} trang tài liệu
          </p>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4 lg:col-span-3">
            <Link to="/du-an/$slug" params={{ slug: project.slug }} className="group block max-w-[16rem] md:max-w-none">
              <ProjectCover project={project} />
            </Link>
          </div>

          <div className="flex flex-col justify-between md:col-span-8 lg:col-span-9">
            <div>
              <h2 id="phu-yen-spotlight-heading" className="text-4xl leading-[1.12] md:text-6xl">
                {project.title}
              </h2>
              <p className="mt-5 max-w-2xl font-serif text-xl leading-relaxed italic text-foreground/90 md:text-2xl">
                {project.summary}
              </p>
            </div>

            <div className="mt-10">
              <p className="eyebrow mb-3 text-muted-foreground">Ba dấu ấn cảnh quan Phú Yên</p>
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {phuYenPhotoGallery.map((photo) => (
                  <figure key={photo.id} className="overflow-hidden border border-foreground/15 bg-background">
                    <img
                      src={photo.src}
                      alt={`${photo.title}, ${photo.location}`}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <figcaption className="border-t border-foreground/10 px-2 py-1.5 text-[0.7rem] leading-tight text-muted-foreground sm:px-3 sm:py-2 sm:text-xs">
                      <span className="block font-medium text-foreground">{photo.title}</span>
                      <span className="hidden sm:block">{photo.credit}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <div className="mt-8 flex justify-end border-t border-foreground/20 pt-6">
              <Link
                to="/du-an/$slug"
                params={{ slug: project.slug }}
                className="group inline-flex min-h-11 items-center gap-3 bg-foreground px-6 text-sm font-normal text-background transition-colors hover:bg-primary"
              >
                Xem dự án Phú Yên
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
