import type { Project } from "@/data/types";
import { pageImage } from "@/lib/assets";

/** First page of the real document, or a dignified editorial sheet for roleplay cases. */
export function ProjectCover({ project, priority = false }: { project: Project; priority?: boolean }) {
  if (project.pages === 0) {
    const isRoleplay = project.slug === "bai-6";
    return (
      <div className="flex aspect-[210/297] w-full flex-col justify-between border border-foreground/30 bg-secondary/80 p-4 text-left sm:p-5">
        <div className="border-b border-foreground/25 pb-2">
          <span className="eyebrow block text-[0.6rem] text-primary">
            {isRoleplay ? "Tình huống" : "Hồ sơ"}
          </span>
        </div>
        <div className="my-auto py-3">
          <span className="block font-serif text-2xl leading-tight italic sm:text-3xl">{project.code}</span>
          <span className="mt-2 block text-[0.7rem] leading-snug text-muted-foreground">
            {isRoleplay ? "Nhân vật Hoàng Anh · 6 nguyên tắc" : "Báo cáo học phần"}
          </span>
        </div>
        <div className="border-t border-foreground/20 pt-2">
          <span className="eyebrow block text-[0.58rem] text-muted-foreground">
            {isRoleplay ? "Sử dụng AI có trách nhiệm" : "Học phần"}
          </span>
        </div>
      </div>
    );
  }
  return (
    <div className="aspect-[210/297] w-full overflow-hidden border border-foreground/15 bg-card">
      <img
        src={pageImage(project.slug, 1)}
        alt={`Trang đầu tài liệu: ${project.title}`}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        width={860}
        height={1216}
        className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.025]"
      />
    </div>
  );
}
