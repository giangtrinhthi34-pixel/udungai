import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { PhuYenSpotlight } from "@/components/site/phu-yen-spotlight";
import { ProjectCover } from "@/components/site/project-cover";
import { featuredSlugs, findProject, projectsIn } from "@/data/projects";
import { heroEyebrow, intro, keywords, owner, pageHead } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "A Journey of Learning — My Digital Portfolio | Trịnh Thị Thùy Linh",
      "Portfolio kỹ năng số của Trịnh Thị Thùy Linh: sự giao thoa giữa Văn học, Điện ảnh và công nghệ số.",
    ),
  component: Home,
});

const coverLayout = [
  { slug: "phu-yen-da-phuong-tien", className: "left-0 top-8 w-[46%] -rotate-2 sm:top-10 sm:-rotate-3" },
  { slug: "prompt-dien-anh", className: "right-0 top-0 w-[48%] rotate-2" },
  { slug: "sang-tao-voi-ai-tao-sinh", className: "left-[26%] top-[34%] w-[47%] -rotate-1 sm:left-[27%] sm:top-[32%]" },
];

function Home() {
  const featured = featuredSlugs.flatMap((slug) => findProject(slug) ?? []);
  const coreProfiles = projectsIn("academic");
  const extendedProfiles = projectsIn("extended");

  return (
    <>
      <section className="shell pt-10 md:pt-16">
        <div className="rise flex flex-wrap items-baseline justify-between gap-2 border-b border-foreground pb-3">
          <p className="eyebrow">{heroEyebrow}</p>
          <p className="eyebrow text-muted-foreground">Digital Skills · Learning · Creativity</p>
        </div>

        <h1 className="rise mt-6 text-[clamp(3rem,9.8vw,8.2rem)] leading-[1.06] tracking-tight [animation-delay:80ms]">
          A Journey <em className="text-primary">of</em> Learning
        </h1>

        <div className="mt-8 grid gap-12 md:mt-12 md:grid-cols-12">
          <div className="rise [animation-delay:180ms] md:col-span-5">
            <p className="eyebrow text-primary">{owner.name}</p>
            <p className="mt-4 max-w-md text-base leading-relaxed">{intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/du-an"
                className="group inline-flex min-h-12 items-center gap-3 bg-foreground px-6 text-sm font-normal text-background transition-colors hover:bg-primary"
              >
                Khám phá hồ sơ
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
              <Link
                to="/ky-nang"
                className="inline-flex min-h-12 items-center border border-foreground px-6 text-sm font-normal transition-colors hover:bg-secondary"
              >
                Kỹ năng &amp; Phản tư
              </Link>
            </div>
          </div>

          <div className="rise relative mx-auto aspect-[6/5] w-full max-w-md [animation-delay:260ms] md:col-span-6 md:col-start-7 md:-mt-4 md:aspect-[5/5] md:max-w-none">
            {coverLayout.map(({ slug, className }) => {
              const project = findProject(slug);
              return project ? (
                <Link
                  key={slug}
                  to="/du-an/$slug"
                  params={{ slug }}
                  className={`group absolute border border-foreground/15 bg-card p-1 transition-transform duration-500 hover:z-10 hover:rotate-0 ${className}`}
                >
                  <ProjectCover project={project} priority />
                </Link>
              ) : null;
            })}
          </div>
        </div>
      </section>

      <section aria-label="Giới thiệu bản thân" className="shell mt-24 md:mt-32">
        <div className="grid gap-10 border-y border-foreground py-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="eyebrow text-primary">About Me</p>
            <h2 className="mt-3 text-4xl leading-[1.15] md:text-5xl">{owner.name}</h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <dl className="divide-y text-sm">
              <div className="grid gap-1 py-3.5 sm:grid-cols-[11rem_minmax(0,1fr)]">
                <dt className="eyebrow text-muted-foreground">Đơn vị</dt>
                <dd>
                  {owner.faculty}, {owner.school}
                </dd>
              </div>
              <div className="grid gap-1 py-3.5 sm:grid-cols-[11rem_minmax(0,1fr)]">
                <dt className="eyebrow text-muted-foreground">Ngành / Lĩnh vực</dt>
                <dd>{owner.field}</dd>
              </div>
              <div className="grid gap-1 py-3.5 sm:grid-cols-[11rem_minmax(0,1fr)]">
                <dt className="eyebrow text-muted-foreground">Học phần</dt>
                <dd>{owner.course}</dd>
              </div>
              <div className="grid gap-1 py-3.5 sm:grid-cols-[11rem_minmax(0,1fr)]">
                <dt className="eyebrow text-muted-foreground">Giảng viên</dt>
                <dd>{owner.lecturer}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section aria-label="Ba từ khóa" className="shell mt-12 md:mt-16">
        <ul className="grid border-b border-foreground md:grid-cols-3">
          {keywords.map((item, i) => (
            <li
              key={item.word}
              className="border-t py-8 md:border-t-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0"
            >
              <p className="eyebrow tabular-nums text-muted-foreground">0{i + 1}</p>
              <h2 className="mt-3 text-3xl leading-[1.2] italic">{item.word}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{item.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell mt-24 md:mt-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-primary">Tuyển chọn học phần</p>
            <h2 className="mt-2 text-4xl leading-[1.12] md:text-6xl">Hồ sơ nổi bật</h2>
          </div>
          <Link to="/du-an" className="text-sm underline underline-offset-4 hover:text-primary">
            {coreProfiles.length} hồ sơ cốt lõi &amp; {extendedProfiles.length} dự án mở rộng
          </Link>
        </div>
        <div className="mt-12 grid gap-x-10 gap-y-14 sm:grid-cols-2 md:grid-cols-12">
          {featured.map((project, i) => (
            <Link
              key={project.slug}
              to="/du-an/$slug"
              params={{ slug: project.slug }}
              className={`group block ${["md:col-span-5", "md:col-span-4 md:mt-20", "md:col-span-3 md:mt-10"][i] ?? ""}`}
            >
              <ProjectCover project={project} />
              <p className="eyebrow mt-5 text-muted-foreground">
                {project.code} · {project.theme}
              </p>
              <h3 className="mt-2 text-2xl leading-[1.2] decoration-1 underline-offset-4 group-hover:underline md:text-3xl">
                {project.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{project.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <PhuYenSpotlight />

      <section className="bg-olive py-20 text-olive-foreground md:py-28">
        <div className="shell grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow opacity-80">Mục lục hành trình</p>
            <h2 className="mt-3 text-4xl leading-[1.18] md:text-5xl">Không chỉ là việc đã làm, mà là cách đã học</h2>
            <p className="mt-6 text-sm leading-relaxed opacity-85">
              Sáu chặng tương ứng sáu hồ sơ cốt lõi: từ sắp đặt dữ liệu, kiểm chứng thông tin đến sáng tạo và chịu
              trách nhiệm với công cụ mình dùng.
            </p>
            <Link to="/ky-nang" className="mt-8 inline-block text-sm underline underline-offset-4">
              Đọc phần phản tư
            </Link>
          </div>
          <ol className="md:col-span-7 md:col-start-6">
            {coreProfiles.map((project, index) => (
              <li key={project.slug} className="border-t border-olive-foreground/30 last:border-b">
                <Link
                  to="/du-an/$slug"
                  params={{ slug: project.slug }}
                  className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-baseline gap-3 py-5 transition-[padding] hover:pl-3 sm:grid-cols-[4rem_10rem_minmax(0,1fr)]"
                >
                  <span className="eyebrow tabular-nums opacity-75">0{index + 1}</span>
                  <span className="font-serif text-2xl italic">{project.theme}</span>
                  <span className="col-start-2 text-sm opacity-90 sm:col-start-3">
                    <span className="block font-normal">{project.title}</span>
                    {project.journeyLabel && project.journeyLabel !== project.title ? (
                      <span className="mt-0.5 block text-xs opacity-80">{project.journeyLabel}</span>
                    ) : null}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <div className="-mb-24 md:-mb-36" />
    </>
  );
}
