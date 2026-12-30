import type { Project } from "./types";

const fig = (slug: string, n: number, caption: string) => ({
  file: `${slug}-hinh-${String(n).padStart(2, "0")}.webp`,
  caption,
});

const PY = "phu-yen-da-phuong-tien";
const MXH = "mang-xa-hoi-sinh-vien";

export const extendedProjects: Project[] = [
  {
    slug: PY,
    category: "extended",
    code: "Mở rộng 1",
    theme: "Kể chuyện",
    title: "Phú Yên – Từ màn ảnh đến điểm đến",
    summary: "Dự án nội dung số lấy cảm hứng từ phim “Tôi thấy hoa vàng trên cỏ xanh” qua hình ảnh cảnh quan và kế hoạch thực hiện trong 7 ngày.",
    documentTitle: "Báo cáo dự án sáng tạo nội dung số đa phương tiện",
    date: "Tháng 11/2026",
    pages: 11,
    status: ["Tài liệu gốc", "Đa phương tiện"],
    intro: {
      source: "doc",
      text: "Chiến dịch mini “Phú Yên – Miền ký ức bước ra từ màn ảnh” khai thác bộ phim “Tôi thấy hoa vàng trên cỏ xanh” (đạo diễn Victor Vũ, 2015) để quảng bá du lịch địa phương.",
    },
    objectives: {
      source: "doc",
      items: [
        "Phân tích tác động của bối cảnh, màu sắc, âm nhạc đến cảm xúc và sự quan tâm của khán giả",
        "Hệ thống hóa thông tin về các địa danh quay phim tại Phú Yên",
        "Xây dựng kế hoạch nội dung thống nhất thông điệp qua hình ảnh và câu chuyện",
        "Thực hành Canva, CapCut và quản lý tiến độ bằng Trello",
      ],
    },
    task: {
      source: "doc",
      text: "Chuyển một vấn đề nghiên cứu nghệ thuật – truyền thông thành hệ thống sản phẩm số cho người trẻ 18–25 tuổi, hoàn thành trong 7 ngày.",
    },
    process: {
      source: "doc",
      text: "Tư liệu được tách thành ba nhóm (điện ảnh, du lịch – địa lý, truyền thông), sau đó triển khai theo lịch bảy ngày với bản thảo storyboard, thiết kế thử trên Canva, dựng thử trên CapCut và theo dõi tiến độ bằng Trello.",
    },
    tools: { source: "doc", items: ["Canva", "CapCut", "Trello", "Google Docs", "Google Search", "Word"] },
    product: {
      source: "doc",
      text: "Báo cáo dự án 11 trang trình bày ý tưởng chiến dịch, phân tích bối cảnh phim và kế hoạch triển khai; kèm bộ ảnh thực tế ba địa danh Phú Yên (Ghềnh Đá Đĩa, Mũi Điện, Nhà thờ Mằng Lăng).",
    },
    reflection: {
      source: "doc",
      text: "Làm nội dung đa phương tiện không phải sao chép một văn bản sang nhiều định dạng, mà là “chuyển ngữ” thông điệp cho phù hợp với cách tiếp nhận của từng kênh.",
    },
    outcomes: {
      source: "doc",
      items: [
        "Sáng tạo thuyết phục khi đứng trên thông tin chính xác",
        "Thông điệp cốt lõi là trục giữ các định dạng liên kết",
        "Công cụ rút ngắn thao tác, thẩm mỹ vẫn đến từ người làm",
        "Kanban giúp kiểm soát khối lượng việc trong 7 ngày",
      ],
    },
    features: [
      {
        kind: "steps",
        title: "Lịch bảy ngày",
        steps: [
          { label: "Ngày 1", text: "Xác định đề tài, mục tiêu, chân dung khán giả; lập bảng quản lý." },
          { label: "Ngày 2", text: "Chọn lọc và đối chiếu chéo tư liệu." },
          { label: "Ngày 3", text: "Bản thảo bài viết và storyboard video." },
          { label: "Ngày 4", text: "Thiết kế infographic." },
          { label: "Ngày 5", text: "Thu âm lời dẫn, dựng bản nháp video." },
          { label: "Ngày 6", text: "Rà soát chính tả, đồng nhất thông điệp và màu sắc." },
          { label: "Ngày 7", text: "Xuất bản, thu thập liên kết, hoàn thiện báo cáo." },
        ],
      },
      {
        kind: "pairs",
        title: "Thách thức và cách xử lý",
        leftLabel: "Thách thức",
        rightLabel: "Giải pháp",
        pairs: [
          { left: "Khó tách tác động của phim khỏi hiệu quả du lịch thực tế.", right: "Nhấn vai trò khơi gợi cảm hứng, không khẳng định nhân quả tuyệt đối." },
          { left: "Màu phim hoài niệm lệch với ảnh thực tế.", right: "Bảng màu trung gian trên Canva, bộ lọc đồng bộ trên CapCut." },
          { left: "Cô đọng nội dung dài cho kịch bản video ngắn 75 giây.", right: "Mỗi cảnh một ý, bỏ thuật ngữ hàn lâm." },
          { left: "Bản quyền hình ảnh và trích đoạn phim.", right: "Dùng tư liệu hợp pháp, trích dẫn nguồn rõ ràng." },
        ],
      },
    ],
    figures: [
      fig(PY, 2, "Bảng Trello quản lý tiến độ dự án"),
      fig(PY, 4, "Thiết kế infographic trên Canva"),
      fig(PY, 5, "Dựng video trên CapCut"),
    ],
    links: [],
    missing: [],
  },
  {
    slug: MXH,
    category: "extended",
    code: "Mở rộng 2",
    theme: "Đọc số liệu",
    title: "Nghiên cứu xã hội học MXH & mức độ hài lòng cuộc sống sinh viên",
    summary: "Phân tích mô tả và tương quan trên một bộ dữ liệu khảo sát giả định gồm 100 sinh viên.",
    documentTitle: "Báo cáo phân tích nghiên cứu xã hội học: Mối liên quan giữa việc sử dụng mạng xã hội và mức độ hài lòng với cuộc sống của sinh viên",
    date: "Tháng 9/2026",
    pages: 5,
    status: ["Mô phỏng — N = 100"],
    caveat: "Toàn bộ số liệu trong dự án này là dữ liệu khảo sát giả định (N = 100), dùng để thực hành phân tích. Đây không phải kết quả khảo sát thực tế.",
    intro: {
      source: "doc",
      text: "Nghiên cứu nhỏ tiếp cận từ lý thuyết kết nối xã hội và so sánh xã hội để xem mạng xã hội liên hệ thế nào với lo âu và mức độ hài lòng.",
    },
    objectives: {
      source: "doc",
      items: [
        "Khảo sát thời gian dùng mạng xã hội, so sánh theo giới tính",
        "Đo tương quan giữa thời gian sử dụng và mức độ lo âu",
        "So sánh lo âu theo năm học",
        "Trực quan hóa quan hệ giữa thời gian sử dụng và sự hài lòng",
      ],
    },
    task: {
      source: "doc",
      text: "Phân tích bộ dữ liệu giả định, trình bày bảng và biểu đồ, rút ra kết luận và đề xuất.",
    },
    process: {
      source: "doc",
      items: ["Thống kê mô tả theo giới tính", "So sánh trung bình theo năm học", "Hệ số tương quan Pearson", "Biểu đồ cột và biểu đồ phân tán"],
    },
    tools: { source: "missing", text: "Báo cáo không ghi phần mềm dùng để phân tích và vẽ biểu đồ." },
    product: {
      source: "doc",
      text: "Báo cáo 5 trang gồm hai bảng số liệu, hai biểu đồ phân tích trên bộ dữ liệu khảo sát giả định (N = 100) và phần giải thích kết quả cùng gợi ý truyền thông về vệ sinh tinh thần trên không gian mạng.",
    },
    reflection: {
      source: "proposed",
      text: "Vì dữ liệu là giả định, giá trị của bài nằm ở cách đọc số liệu. Điểm tôi muốn làm tốt hơn là phân biệt rõ tương quan với nhân quả khi viết kết luận.",
    },
    outcomes: {
      source: "doc",
      items: [
        "Trên bộ dữ liệu giả định, thời gian dùng trung bình là 4,04 giờ/ngày",
        "Tương quan với lo âu: r = +0,678",
        "Tương quan với sự hài lòng: r = −0,481",
      ],
    },
    features: [
      {
        kind: "table",
        title: "Theo giới tính",
        columns: ["Giới tính", "Số SV", "Giờ MXH/ngày", "Lo âu (1–10)", "Hài lòng (1–10)"],
        rows: [
          ["Nam", "50", "4,14", "5,30", "6,24"],
          ["Nữ", "50", "3,93", "4,86", "6,60"],
          ["Toàn mẫu", "100", "4,04", "5,08", "6,42"],
        ],
        note: "Dữ liệu giả định.",
      },
      {
        kind: "table",
        title: "Theo năm học",
        columns: ["Năm học", "Số SV", "Giờ MXH/ngày", "Lo âu (1–10)", "Hài lòng (1–10)"],
        rows: [
          ["Năm 1", "34", "4,29", "5,44", "6,29"],
          ["Năm 2", "20", "3,89", "4,70", "6,70"],
          ["Năm 3", "24", "4,02", "4,92", "6,08"],
          ["Năm 4", "22", "3,77", "5,05", "6,73"],
        ],
        note: "Dữ liệu giả định.",
      },
    ],
    figures: [
      fig(MXH, 2, "Lo âu trung bình theo năm học (dữ liệu giả định)"),
      fig(MXH, 3, "Thời gian dùng mạng xã hội và sự hài lòng (dữ liệu giả định)"),
    ],
    links: [],
    missing: [],
  },
];
