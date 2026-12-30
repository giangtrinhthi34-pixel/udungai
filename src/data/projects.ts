import { academicProjects } from "./academic";
import { extendedProjects } from "./more-projects";
import type { Category, Project } from "./types";

export const projects: Project[] = [...academicProjects, ...extendedProjects];

export const projectsIn = (category: Category) => projects.filter((p) => p.category === category);

export const findProject = (slug: string) => projects.find((p) => p.slug === slug);

export const categories: Record<Category, { letter: string; name: string; description: string }> = {
  academic: {
    letter: "A",
    name: "6 hồ sơ cốt lõi",
    description: "Sáu hồ sơ ưu tiên hàng đầu của học phần Nhập môn Công nghệ số và Trí tuệ nhân tạo.",
  },
  extended: {
    letter: "B",
    name: "Dự án mở rộng",
    description: "Hai dự án đi xa hơn: kể chuyện đa phương tiện và đọc số liệu xã hội.",
  },
};

export const featuredSlugs = ["prompt-dien-anh", "sang-tao-voi-ai-tao-sinh", "danh-gia-nguon-thong-tin"];

/** 8-row transparency table: 6 core profiles + 2 extended projects. */
export const transparencyRows: { code: string; title: string; kind: string; evidence: string; note: string }[] = [
  {
    code: "Bài 1",
    title: "Quản lý tệp & dữ liệu cá nhân",
    kind: "Hồ sơ cốt lõi",
    evidence: "Tài liệu gốc (4 + 4 trang)",
    note: "Gộp DU_LIEU_CA_NHAN; ví dụ 176/200 tệp là mô phỏng",
  },
  {
    code: "Bài 2",
    title: "Thẩm định nguồn học thuật",
    kind: "Hồ sơ cốt lõi",
    evidence: "Tài liệu gốc (7 trang) + Harvard",
    note: "11 nguồn Harvard; Northey et al. 2025: Australasian Marketing Journal",
  },
  {
    code: "Bài 3",
    title: "Prompt Engineering",
    kind: "Hồ sơ cốt lõi",
    evidence: "Tài liệu gốc (11 trang)",
    note: "3 tác vụ × 3 cấp độ trên GPT-4o & Gemini; 12 hình minh chứng",
  },
  {
    code: "Bài 4",
    title: "Hợp tác & điều phối nhóm",
    kind: "Hồ sơ cốt lõi",
    evidence: "Tài liệu gốc (15 trang)",
    note: "Nhóm 19 — 5 thành viên (Zalo, Google Docs, Drive, Zoom)",
  },
  {
    code: "Bài 5",
    title: "Sáng tạo nội dung với AI tạo sinh",
    kind: "Hồ sơ cốt lõi",
    evidence: "Tài liệu gốc (10 trang) + SVG",
    note: "Màu sắc hoài niệm trong điện ảnh Việt Nam; kèm infographic",
  },
  {
    code: "Bài 6",
    title: "Sử dụng AI có đạo đức và trách nhiệm",
    kind: "Hồ sơ cốt lõi",
    evidence: "Bài tình huống + SVG",
    note: "Nhân vật Hoàng Anh; đối chiếu VNU1001, AILFS 1.0, UNESCO 2023",
  },
  {
    code: "Mở rộng 1",
    title: "Phú Yên – Từ màn ảnh đến điểm đến",
    kind: "Dự án mở rộng",
    evidence: "Tài liệu gốc (11 trang) + ảnh thực tế",
    note: "Kèm 3 ảnh thật Wikimedia Commons (Ghềnh Đá Đĩa, Mũi Điện, Mằng Lăng)",
  },
  {
    code: "Mở rộng 2",
    title: "MXH & mức độ hài lòng cuộc sống sinh viên",
    kind: "Dự án mở rộng",
    evidence: "Báo cáo mô phỏng (5 trang)",
    note: "Dữ liệu giả định N = 100",
  },
];
