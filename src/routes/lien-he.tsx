import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { PortfolioPdfLink } from "@/components/site/pdf-link";
import { owner, pageHead } from "@/data/site";

export const Route = createFileRoute("/lien-he")({
  head: () =>
    pageHead(
      "Lời kết — My Digital Portfolio | Trịnh Thị Thùy Linh",
      "Lời kết và thông tin học phần cho portfolio A Journey of Learning của Trịnh Thị Thùy Linh.",
    ),
  component: ClosingPage,
});

function ClosingPage() {
  return (
    <section className="shell pt-12 md:pt-20">
      <p className="eyebrow rise text-muted-foreground">Trang cuối</p>
      <h1 className="rise mt-3 text-5xl leading-[1.08] md:text-8xl">Lời kết</h1>

      <div className="mt-14 grid gap-14 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="font-serif text-3xl leading-snug italic md:text-4xl">
            Cảm ơn bạn đã dành thời gian đi qua hành trình này.
          </p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            Từ việc sắp xếp một thư mục gọn gàng, kiểm chứng nguồn học thuật đến đối thoại và sáng tạo cùng AI có trách
            nhiệm, mỗi bài tập đều ghi lại cách tôi học, thử nghiệm và giữ chủ quyền tư duy trong lĩnh vực Văn học –
            Điện ảnh.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <PortfolioPdfLink className="inline-flex min-h-12 items-center bg-foreground px-7 text-sm font-normal text-background transition-colors hover:bg-primary" />
            <Link
              to="/du-an"
              className="group inline-flex min-h-12 items-center gap-3 border border-foreground px-6 text-sm font-normal transition-colors hover:bg-secondary"
            >
              Xem lại dự án
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <p className="border-b border-foreground pb-5 font-serif text-3xl md:text-4xl">{owner.name}</p>
          <dl className="divide-y text-sm">
            <div className="grid gap-1 py-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
              <dt className="eyebrow text-muted-foreground">Đơn vị</dt>
              <dd>
                {owner.faculty}, {owner.school}
              </dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
              <dt className="eyebrow text-muted-foreground">Lĩnh vực</dt>
              <dd>{owner.field}</dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
              <dt className="eyebrow text-muted-foreground">Học phần</dt>
              <dd>{owner.course}</dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
              <dt className="eyebrow text-muted-foreground">Giảng viên</dt>
              <dd>{owner.lecturer}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
