import { createFileRoute, Link } from "@tanstack/react-router";

import { findProject } from "@/data/projects";
import { pageHead } from "@/data/site";
import { reflectionLead, reflections, skills } from "@/data/skills";

export const Route = createFileRoute("/ky-nang")({
  head: () =>
    pageHead(
      "Kỹ năng & Phản tư — My Digital Portfolio | Trịnh Thị Thùy Linh",
      "Tổng kết những kỹ năng đã học, điều nhận ra và định hướng cải thiện trong học phần.",
    ),
  component: SkillsPage,
});

function SkillsPage() {
  return (
    <>
      <section className="shell pt-12 md:pt-20">
        <p className="eyebrow rise text-muted-foreground">Nhìn lại</p>
        <h1 className="rise mt-3 text-5xl leading-[1.08] md:text-8xl">
          Kỹ năng <em>&amp;</em> Phản tư
        </h1>
        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Tổng kết những kỹ năng số đã rèn luyện qua các bài tập, điều rút ra sau quá trình học và định hướng cải thiện
          tiếp theo.
        </p>
      </section>

      <section id="ky-nang-so" className="shell mt-16 md:mt-24">
        <h2 className="border-b border-foreground pb-4 text-3xl leading-[1.2] md:text-4xl">
          <span className="mr-4 text-primary italic">A.</span>Kỹ năng đã học
        </h2>
        <ol>
          {skills.map((skill, i) => (
            <li key={skill.name} className="grid gap-6 border-b py-10 md:grid-cols-12 md:gap-8">
              <p className="font-serif text-4xl tabular-nums text-muted-foreground italic md:col-span-1">0{i + 1}</p>
              <div className="md:col-span-5">
                <h3 className="text-3xl leading-[1.2]">{skill.name}</h3>
                <p className="eyebrow mt-2 text-primary">{skill.vietnamese}</p>
                <p className="mt-4 text-sm leading-relaxed">{skill.description}</p>
              </div>
              <div className="space-y-5 md:col-span-6">
                <ul>
                  {skill.evidence.map((item) => {
                    const project = findProject(item.slug);
                    return (
                      <li key={`${item.slug}-${item.detail}`} className="border-b">
                        <Link
                          to="/du-an/$slug"
                          params={{ slug: item.slug }}
                          className="group grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 py-3 text-sm"
                        >
                          <span className="font-serif italic">{project?.code}</span>
                          <span className="group-hover:text-primary group-hover:underline">{item.detail}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <dl className="grid gap-3 bg-secondary p-4 text-sm leading-relaxed">
                  <div>
                    <dt className="eyebrow text-muted-foreground">Khó khăn gặp phải</dt>
                    <dd className="mt-1">{skill.challenge}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-primary">Cách khắc phục</dt>
                    <dd className="mt-1">{skill.fix}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-muted-foreground">Định hướng cải thiện</dt>
                    <dd className="mt-1">{skill.next}</dd>
                  </div>
                </dl>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="phan-tu" className="mt-20 bg-secondary py-20 md:mt-28 md:py-28">
        <div className="shell">
          <h2 className="text-3xl leading-[1.2] md:text-4xl">
            <span className="mr-4 text-primary italic">B.</span>Phản tư học tập
          </h2>
          <div className="mt-10 grid md:grid-cols-12">
            <blockquote className="md:col-span-10 md:col-start-2">
              <p className="font-serif text-3xl leading-snug italic md:text-5xl md:leading-[1.22]">{reflectionLead}</p>
            </blockquote>
          </div>
          <div className="mt-16">
            {reflections.map(({ title, block }) => (
              <section key={title} className="grid gap-4 border-t border-foreground/30 py-10 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-4">
                  <h3 className="text-2xl leading-[1.2] md:text-3xl">{title}</h3>
                </div>
                <ul className="md:col-span-7 md:col-start-6">
                  {block.items?.map((item) => (
                    <li
                      key={item}
                      className="border-b border-foreground/15 py-3 leading-relaxed first:pt-0 last:border-b-0"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>
      <div className="-mb-24 md:-mb-36" />
    </>
  );
}
