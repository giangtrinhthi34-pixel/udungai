import { InfographicCard } from "@/components/site/infographic-card";

const boundaryZones = [
  {
    zone: "Vùng Xanh",
    tone: "border-l-4 border-[#2F4538] bg-[#2F4538]/8",
    badge: "Được dùng",
    text: "Gợi ý hướng tiếp cận, lên dàn ý nháp, soát lỗi chính tả và diễn đạt.",
  },
  {
    zone: "Vùng Vàng",
    tone: "border-l-4 border-[#9A7B2C] bg-[#9A7B2C]/10",
    badge: "Dùng có kiểm chứng",
    text: "Tóm tắt tài liệu đã có nguồn gốc rõ ràng, đối chiếu lại thông tin và khai báo công cụ đã dùng.",
  },
  {
    zone: "Vùng Đỏ",
    tone: "border-l-4 border-[#8B2F2A] bg-[#8B2F2A]/8",
    badge: "Không chấp nhận",
    text: "Nộp nguyên bản đầu ra của AI, bịa nguồn/trích dẫn, rò rỉ dữ liệu nhạy cảm chưa công bố.",
  },
];

const checklist30s = [
  "Luận điểm cốt lõi và cách diễn đạt cuối cùng có phải do chính tôi viết và chịu trách nhiệm?",
  "Tôi đã ghi rõ công cụ AI, phạm vi hỗ trợ và phần đóng góp cá nhân chưa?",
  "Mọi tên tác giả, năm, số liệu và trích dẫn đã được đối chiếu với nguồn gốc chưa?",
  "Nội dung nhập vào AI có chứa dữ liệu nhạy cảm hoặc thông tin chưa công bố không?",
  "Bối cảnh, ví dụ và tài liệu Việt Nam đã được kiểm tra để tránh thiên lệch chưa?",
];

export function Bai6InfographicBlueprint({ principles }: { principles: string[] }) {
  return (
    <section
      id="infographic-de-xuat"
      className="scroll-mt-24 border-t py-10 md:py-14"
      aria-labelledby="infographic-de-xuat-heading"
    >
      <div>
        <p className="eyebrow text-primary">Infographic &amp; bố cục</p>
        <h2 id="infographic-de-xuat-heading" className="mt-2 text-3xl leading-[1.2] md:text-4xl">
          “Hỗ trợ tư duy, không thay thế tư duy”
        </h2>
      </div>

      <div className="mt-8 space-y-12">
        <InfographicCard
          eyebrow="Bản đồ họa vector (SVG / PNG)"
          title="Sử dụng AI có trách nhiệm trong học thuật – Hỗ trợ tư duy, không thay thế tư duy"
          svgPath="/infographics/bai-6-ai-co-trach-nhiem.svg"
          downloadName="bai-6-ai-co-trach-nhiem"
          width={1200}
          height={1520}
          alt="Infographic sử dụng AI có trách nhiệm trong học thuật với ba vùng ranh giới, sáu nguyên tắc cá nhân, checklist 30 giây và đối chiếu ĐHQGHN, VNU-USSH và UNESCO."
          caption="A Journey of Learning · ĐHQGHN / VNU-USSH · UNESCO (2023)."
        />

        <div className="break-inside-avoid">
          <p className="eyebrow mb-4 text-muted-foreground">Khối 1 — 3 vùng ranh giới</p>
          <div className="grid gap-4 md:grid-cols-3 print:grid-cols-3">
            {boundaryZones.map((item) => (
              <div key={item.zone} className={`break-inside-avoid p-5 ${item.tone}`}>
                <p className="eyebrow text-muted-foreground">{item.badge}</p>
                <h3 className="mt-2 font-serif text-2xl">{item.zone}</h3>
                <p className="mt-2 text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow mb-4 text-muted-foreground">Khối 2 — 6 nguyên tắc cá nhân</p>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-2">
            {principles.map((principle, index) => (
              <li key={principle} className="break-inside-avoid border border-foreground/20 bg-card p-5">
                <span className="font-serif text-2xl tabular-nums text-primary italic">0{index + 1}</span>
                <p className="mt-2 text-sm leading-relaxed">{principle}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="break-inside-avoid bg-secondary p-6 md:p-8">
          <p className="eyebrow text-primary">Khối 3 — Checklist 30 giây trước khi nộp bài</p>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed">
            {checklist30s.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 inline-block size-4 shrink-0 border border-foreground/50" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
