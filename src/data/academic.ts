import type { Project } from "./types";

const fig = (slug: string, n: number, caption: string) => ({
  file: `${slug}-hinh-${String(n).padStart(2, "0")}.webp`,
  caption,
});

const BAI1 = "quan-ly-tep-thu-muc";
const BAI3 = "prompt-dien-anh";
const BAI4 = "hop-tac-truc-tuyen";
const BAI5 = "sang-tao-voi-ai-tao-sinh";
export const academicProjects: Project[] = [
  {
    slug: BAI1,
    category: "academic",
    code: "Bài 1",
    theme: "Sắp đặt",
    title: "Quản lý tệp & dữ liệu cá nhân",
    summary:
      "Mười hai thao tác nền tảng trong File Explorer, ghép với bài tổ chức dữ liệu cá nhân: cấu trúc thư mục, quy tắc đặt tên và kế hoạch sao lưu.",
    pages: 4,
    status: ["Tài liệu gốc", "Ví dụ mô phỏng"],
    profileNote:
      "Gộp tài liệu bổ trợ DU_LIEU_CA_NHAN. Số liệu ví dụ 176/200 tệp (88%) là mô phỏng.",
    journeyLabel: "Quản lý tệp & dữ liệu cá nhân",
    extraDocuments: [{ slug: "du-lieu-ca-nhan", title: "Báo cáo thực hành: Tổ chức và quản lý dữ liệu cá nhân", pages: 4 }],
    intro: {
      source: "doc",
      text: "Bài thực hành các thao tác cơ bản với tệp và thư mục trên Windows, thực hiện trong thư mục ThucHanh_TrinhThiThuyLinh và minh họa bằng ảnh chụp màn hình.",
    },
    objectives: {
      source: "brief",
      items: [
        "Rèn luyện kỹ năng tạo, đổi tên, sao chép, di chuyển, xóa tập tin và thư mục một cách thành thạo trên hệ điều hành Windows",
        "Đánh giá tình trạng dữ liệu cá nhân, thiết kế cách phân loại và đặt tên, lập phương án sao lưu",
      ],
    },
    task: {
      source: "brief",
      items: [
        "Thực hiện lần lượt các yêu cầu trong File Explorer và nộp tài liệu kèm ảnh chụp màn hình minh họa chi tiết từng bước",
        "Bài bổ trợ: đánh giá trước khi tổ chức, thiết kế phân loại và đặt tên, tổ chức lại dữ liệu, lập chiến lược sao lưu, nêu thách thức và lợi ích",
      ],
    },
    process: { source: "brief", text: "Trình tự mười hai bước được trình bày bên dưới." },
    tools: {
      source: "doc",
      items: ["File Explorer (Windows)", "Recycle Bin", "Phím tắt Windows + E, Ctrl + C, Ctrl + X, Ctrl + V, Shift + Delete"],
    },
    product: {
      source: "doc",
      text: "Báo cáo thực hành 4 trang gồm các bước thao tác và ảnh chụp màn hình trên ổ C:, ghép với báo cáo tổ chức dữ liệu cá nhân 4 trang (cây thư mục ví dụ mô phỏng DU_LIEU_CA_NHAN với số liệu minh họa 176/200 tệp — 88%, quy tắc đặt tên và lịch sao lưu; không phải dữ liệu cá nhân thực tế).",
    },
    reflection: {
      source: "proposed",
      text: "Bài tập đơn giản nhưng đặt nền cho cách tổ chức dữ liệu về sau: hiểu sự khác nhau giữa sao chép và di chuyển, giữa đưa vào Thùng rác và xóa vĩnh viễn giúp tôi thao tác có chủ đích hơn và tránh mất tệp ngoài ý muốn. Sắp xếp dữ liệu là một thói quen hơn là một lần dọn dẹp.",
    },
    outcomes: {
      source: "proposed",
      items: [
        "Phân biệt Copy – Paste và Cut – Paste",
        "Biết khi nào tệp còn có thể khôi phục",
        "Dùng phím tắt cho các thao tác lặp lại",
        "Giảm thời gian tìm kiếm và hạn chế nhầm lẫn phiên bản",
      ],
    },
    features: [
      {
        kind: "tree",
        title: "Cây thư mục DU_LIEU_CA_NHAN (ví dụ mô phỏng)",
        root: "DU_LIEU_CA_NHAN",
        branches: [
          { name: "01_HOC_TAP", hint: "Tài liệu môn học" },
          { name: "02_HINH_ANH", hint: "Ảnh cá nhân, học tập" },
          { name: "03_VIDEO", hint: "Video dự án, cá nhân" },
          { name: "04_TAI_LIEU_CA_NHAN", hint: "Hồ sơ, giấy tờ" },
          { name: "05_DU_AN", hint: "Tệp theo từng dự án" },
          { name: "06_LUU_TRU", hint: "Tài liệu cũ theo năm" },
        ],
      },
      {
        kind: "steps",
        title: "Trình tự thao tác",
        steps: [
          { label: "01", text: "Mở File Explorer" },
          { label: "02", text: "Truy cập ổ đĩa" },
          { label: "03", text: "Tạo thư mục mới" },
          { label: "04", text: "Vào thư mục vừa tạo" },
          { label: "05", text: "Tạo tệp GhiChu.txt" },
          { label: "06", text: "Đổi tên thành GhiChuQuanTrong.txt" },
          { label: "07", text: "Tạo thư mục con TaiLieu" },
          { label: "08", text: "Sao chép tệp vào TaiLieu" },
          { label: "09", text: "Tạo và di chuyển DiChuyen.txt" },
          { label: "10", text: "Xóa tệp vào Thùng rác" },
          { label: "11", text: "Xóa vĩnh viễn với Shift + Delete" },
          { label: "12", text: "Khôi phục từ Thùng rác" },
        ],
      },
    ],
    figures: [
      fig(BAI1, 3, "Thư mục ThucHanh_TrinhThiThuyLinh vừa tạo"),
      fig(BAI1, 4, "Bên trong thư mục mới"),
      fig(BAI1, 5, "Tạo tệp GhiChu.txt"),
      fig(BAI1, 6, "Đổi tên tệp"),
      fig(BAI1, 7, "Tạo thư mục con TaiLieu"),
      fig(BAI1, 8, "Sao chép tệp vào TaiLieu"),
      fig(BAI1, 9, "Di chuyển tệp"),
      fig(BAI1, 10, "Tệp trong Recycle Bin"),
      fig(BAI1, 11, "Cảnh báo xóa vĩnh viễn"),
      fig(BAI1, 12, "Sau khi khôi phục"),
      { file: "du-lieu-ca-nhan-hinh-01.webp", caption: "Trước khi sắp xếp (ví dụ mô phỏng)" },
      { file: "du-lieu-ca-nhan-hinh-02.webp", caption: "Thư mục cấp cao DU_LIEU_CA_NHAN (ví dụ mô phỏng)" },
      { file: "du-lieu-ca-nhan-hinh-03.webp", caption: "Thư mục con và tên tệp (ví dụ mô phỏng)" },
      { file: "du-lieu-ca-nhan-hinh-04.webp", caption: "Sao lưu dữ liệu (ví dụ mô phỏng)" },
    ],
    links: [],
    missing: [],
  },
  {
    slug: "danh-gia-nguon-thong-tin",
    category: "academic",
    code: "Bài 2",
    theme: "Kiểm chứng",
    title: "Thẩm định nguồn học thuật",
    summary: "Phim ảnh, hình ảnh điểm đến và ý định du lịch: 11 nguồn được đối chiếu và xếp hạng.",
    documentTitle: "Báo cáo thực hành: Tìm kiếm và đánh giá độ tin cậy của nguồn thông tin",
    pages: 7,
    status: ["Tài liệu gốc", "11 nguồn Harvard"],
    profileNote: "8 bài báo khoa học, 1 sách chuyên khảo, 2 nguồn mở.",
    intro: {
      source: "doc",
      text: "Báo cáo xem xét cách phim điện ảnh và truyền hình góp phần hình thành hình ảnh điểm đến và ý định du lịch của khán giả, liên hệ với bộ phim “Tôi thấy hoa vàng trên cỏ xanh” (2015) và các địa điểm tại Phú Yên.",
    },
    objectives: {
      source: "brief",
      text: "Phát triển kỹ năng tìm kiếm và đánh giá thông tin học thuật từ các nguồn đáng tin cậy.",
    },
    task: {
      source: "brief",
      items: [
        "Chọn một chủ đề liên quan đến ngành học",
        "Thu thập ít nhất 10 tài liệu, trong đó ít nhất 5 bài báo khoa học",
        "Đánh giá theo tác giả, cơ quan xuất bản, phương pháp, trích dẫn, tính cập nhật",
        "Lập bảng tổng hợp xếp hạng và danh mục tham khảo Harvard",
      ],
    },
    process: {
      source: "doc",
      items: [
        "Tìm qua Google Scholar và tìm kiếm web theo tiêu đề, tác giả, DOI, tạp chí, từ khóa Anh – Việt",
        "Từ khóa: film-induced tourism, movie-induced tourism, destination image, travel intention, film tourism Vietnam",
        "Phạm vi từ nghiên cứu nền tảng năm 1998 đến công trình cập nhật 2025",
        "Đối chiếu từng nguồn theo năm tiêu chí rồi xếp hạng trên thang 5",
      ],
    },
    tools: { source: "doc", items: ["Google Scholar", "Tìm kiếm web", "Mã DOI", "Chuẩn trích dẫn Harvard"] },
    product: {
      source: "doc",
      text: "Báo cáo với bảng đánh giá 11 tài liệu (8 bài báo khoa học, 1 sách chuyên khảo, 2 nguồn mở của cơ quan du lịch) và danh mục tham khảo Harvard.",
    },
    reflection: {
      source: "proposed",
      text: "Điều đáng giữ lại nhất là thói quen hỏi: nguồn này được làm bằng cách nào, và nó cho phép kết luận đến đâu? Một nguồn chính thức vẫn có thể mang tính quảng bá; một nghiên cứu tốt vẫn có giới hạn về mẫu và bối cảnh.",
    },
    outcomes: {
      source: "doc",
      items: [
        "Ưu tiên bài báo bình duyệt có DOI, nêu rõ phương pháp và dữ liệu",
        "Không suy luận rằng bộ phim là nguyên nhân duy nhất làm tăng lượng khách",
        "Ý định du lịch không đồng nghĩa với chuyến đi thực tế",
      ],
    },
    features: [
      {
        kind: "table",
        title: "Bảng xếp hạng độ tin cậy",
        columns: ["Nguồn", "Loại", "Xếp hạng"],
        rows: [
          ["Riley, Baker & Van Doren (1998)", "Bài báo khoa học", "5/5"],
          ["Hudson & Ritchie (2006)", "Bài báo khoa học", "5/5"],
          ["Hudson, Wang & Moreno Gil (2011)", "Bài báo khoa học", "5/5"],
          ["Hahm & Wang (2011)", "Bài báo khoa học", "4/5"],
          ["Quintal & Phau (2015)", "Bài báo khoa học", "5/5"],
          ["Beeton (2016)", "Sách chuyên khảo", "5/5"],
          ["Dela Cruz & Lacap (2023)", "Bài báo khoa học", "4/5"],
          ["Luong (2024)", "Bài báo khoa học", "5/5"],
          ["Northey et al. (2025)", "Bài báo khoa học", "5/5"],
          ["Cục Du lịch Quốc gia (2016)", "Nguồn mở", "3/5"],
          ["Cục Du lịch Quốc gia (2022)", "Nguồn mở", "3/5"],
        ],
      },
    ],
    figures: [],
    links: [
      { label: "Riley et al. (1998), Annals of Tourism Research", url: "https://doi.org/10.1016/S0160-7383(98)00045-0" },
      { label: "Hudson & Ritchie (2006), Journal of Travel Research", url: "https://doi.org/10.1177/0047287506286720" },
      { label: "Hudson et al. (2011), International Journal of Tourism Research", url: "https://doi.org/10.1002/jtr.808" },
      { label: "Hahm & Wang (2011), Journal of Travel & Tourism Marketing", url: "https://doi.org/10.1080/10548408.2011.546209" },
      { label: "Quintal & Phau (2015), Tourism Review", url: "https://doi.org/10.1108/TR-03-2014-0009" },
      { label: "Beeton (2016), Film-Induced Tourism", url: "https://doi.org/10.21832/9781845415853" },
      { label: "Dela Cruz & Lacap (2023)", url: "https://doi.org/10.30519/ahtr.1032405" },
      { label: "Luong (2024)", url: "https://doi.org/10.1002/jtr.2729" },
      { label: "Northey et al. (2025), Australasian Marketing Journal", url: "https://doi.org/10.1177/14413582251400778" },
      { label: "The unique beauty of nature at Mon Beach (2016)", url: "https://vietnamtourism.vn/en/index.php/news/items/11226" },
      { label: "Phu Yen – A rising star of this summer (2022)", url: "https://vietnamtourism.gov.vn/en/printer/17390?type=1" },
    ],
    missing: [],
  },
  {
    slug: BAI3,
    category: "academic",
    code: "Bài 3",
    theme: "Đối thoại",
    title: "Prompt Engineering",
    summary: "Ba tác vụ, ba cấp độ prompt: từ một câu hỏi ngắn đến một yêu cầu có vai trò và cấu trúc.",
    documentTitle: "Báo cáo bài tập thực hành thiết kế, tối ưu hóa và đánh giá hiệu quả kỹ thuật Prompt Engineering",
    date: "Tháng 10/2026",
    pages: 11,
    status: ["Tài liệu gốc"],
    profileNote: "3 tác vụ điện ảnh × 3 cấp độ prompt trên GPT-4o & Gemini.",
    intro: {
      source: "doc",
      text: "Thử nghiệm so sánh prompt trên ba tác vụ gắn với ngành học: tóm tắt bài phân tích phim “Spirited Away”, giải thích khái niệm Mise-en-scène và tạo câu hỏi ôn tập về ngôn ngữ điện ảnh, kịch bản.",
    },
    objectives: {
      source: "brief",
      text: "Phát triển kỹ năng viết prompt hiệu quả để tận dụng tối đa khả năng của các mô hình ngôn ngữ lớn trong học tập.",
    },
    task: {
      source: "brief",
      items: [
        "Chọn 3 tác vụ học tập: tóm tắt, giải thích, tạo câu hỏi ôn tập",
        "Viết 3 phiên bản prompt cho mỗi tác vụ: cơ bản, cải tiến, nâng cao",
        "Thử trên công cụ AI, so sánh và phân tích kết quả",
        "Tổng hợp nguyên tắc viết prompt",
      ],
    },
    process: {
      source: "doc",
      items: [
        "Cơ bản: một câu ngắn",
        "Cải tiến: thêm đối tượng, số lượng, định dạng",
        "Nâng cao: Role Prompting, Chain-of-Thought, ẩn dụ, Few-Shot và ràng buộc",
        "Ghi lại câu trả lời bằng ảnh chụp màn hình rồi đối chiếu trong một bảng",
      ],
    },
    tools: { source: "doc", items: ["ChatGPT (GPT-4o)", "Google Gemini"] },
    product: {
      source: "doc",
      text: "Báo cáo gồm 9 prompt, ảnh chụp kết quả, bảng so sánh và 5 nguyên tắc viết prompt cho sinh viên điện ảnh.",
    },
    reflection: {
      source: "proposed",
      text: "Prompt tốt không chỉ là prompt dài, mà là prompt nói rõ vai trò, người đọc và hình dạng của câu trả lời. Ở tác vụ tóm tắt, AI cho biết chưa nhận được nội dung bài viết nên chỉ đưa ra một khung phân tích tham khảo — lời nhắc rằng phải đưa tài liệu nguồn vào và kiểm tra AI thực sự đã đọc gì.",
    },
    outcomes: {
      source: "doc",
      items: [
        "Giao cho AI một góc nhìn chuyên môn",
        "Phân tách ngôn ngữ hình ảnh: góc máy, ánh sáng, màu sắc, âm thanh, dàn cảnh",
        "Yêu cầu ví dụ từ tác phẩm thật",
        "Đưa mẫu định dạng (few-shot)",
        "Tiếp tục đối thoại phản biện",
      ],
    },
    features: [
      {
        kind: "table",
        title: "So sánh ba cấp độ prompt",
        columns: ["Tác vụ", "Cơ bản", "Cải tiến", "Nâng cao"],
        rows: [
          ["Tóm tắt phê bình", "Lan man, chỉ kể lại cốt truyện.", "Đúng độ dài, chưa nêu phương pháp Ký hiệu học.", "Tách rõ 4 phần, làm nổi bật giá trị biểu tượng."],
          ["Giải thích khái niệm", "Định nghĩa khô, khó hiểu với năm nhất.", "Dễ hiểu, có ví dụ, chưa phân tích sâu.", "Ẩn dụ nhạc trưởng, cấu trúc 5 phần."],
          ["Câu hỏi ôn tập", "Học vẹt tên phim, tác giả.", "Có trắc nghiệm, tự luận, đáp án; mức cơ bản.", "Phân loại theo thang Bloom, gợi tư duy biên kịch."],
        ],
        note: "Đánh giá ghi trong báo cáo.",
      },
    ],
    figures: [
      fig(BAI3, 2, "Prompt 1.1 — tóm tắt, cơ bản"),
      fig(BAI3, 3, "Prompt 1.2 — tóm tắt, cải tiến"),
      fig(BAI3, 4, "Prompt 1.3 — tóm tắt, nâng cao"),
      fig(BAI3, 5, "Prompt 1.3 — phần tiếp của câu trả lời"),
      fig(BAI3, 6, "Prompt 2.1 — giải thích, cơ bản"),
      fig(BAI3, 7, "Prompt 2.2 — giải thích, cải tiến"),
      fig(BAI3, 8, "Prompt 2.3 — giải thích, nâng cao"),
      fig(BAI3, 9, "Prompt 2.3 — ví dụ khung hình"),
      fig(BAI3, 10, "Prompt 3.1 — câu hỏi, cơ bản"),
      fig(BAI3, 11, "Prompt 3.2 — câu hỏi, cải tiến"),
      fig(BAI3, 12, "Prompt 3.2 — đáp án"),
      fig(BAI3, 13, "Prompt 3.3 — câu hỏi, nâng cao"),
    ],
    links: [
      {
        label: "Bài viết về Spirited Away dùng trong prompt 1.1",
        url: "https://www.lofficielvietnam.com/pop-music-film/spirited-away-tu-nam-com-cua-chihiro-cho-den-y-nghia-cua-viec-truong-thanh",
      },
    ],
    missing: [],
  },
  {
    slug: BAI4,
    category: "academic",
    code: "Bài 4",
    theme: "Cộng tác",
    title: "Hợp tác & điều phối nhóm",
    summary: "Một tuần điều phối tài liệu nhóm với Zalo, Google Docs, Google Drive và Zoom.",
    documentTitle: "Báo cáo ứng dụng công cụ hợp tác trực tuyến và quản lý điều phối cá nhân trong dự án nhóm",
    date: "Tháng 10/2026",
    pages: 15,
    status: ["Tài liệu gốc"],
    profileNote: "Nhóm 19 — 5 thành viên; Zalo, Google Docs, Google Drive, Zoom.",
    intro: {
      source: "doc",
      text: "Nhóm 19 gồm 5 thành viên triển khai dự án nghiên cứu ứng dụng AI trong lĩnh vực khoa học xã hội, nhân văn và nghệ thuật. Báo cáo cá nhân ghi lại vai trò phụ trách nghiên cứu kịch bản và điều phối tài liệu.",
    },
    objectives: {
      source: "brief",
      text: "Thành thạo các công cụ hợp tác trực tuyến và thể hiện năng lực quản lý, điều phối cá nhân trong dự án nhóm.",
    },
    task: {
      source: "brief",
      items: [
        "Dùng ít nhất 3 công cụ: quản lý dự án, soạn thảo, lưu trữ, giao tiếp",
        "Trong một tuần: tự quản lý nhiệm vụ, đóng góp trên tài liệu chung, thảo luận, tổ chức tệp",
        "Viết báo cáo cá nhân kèm ảnh chụp minh chứng",
      ],
    },
    process: {
      source: "doc",
      items: [
        "Zalo: giao việc, đặt thời hạn, gắn thẻ và ghim tin nhắn",
        "Google Docs: đề xuất chỉnh sửa, nhận xét, theo dõi lịch sử phiên bản",
        "Google Drive: cây thư mục 3 cấp, quy tắc đặt tên, phân quyền Editor – Commenter – Viewer",
        "Zoom: họp nhóm, chia sẻ màn hình, gửi chương trình họp trước",
      ],
    },
    tools: { source: "doc", items: ["Zalo", "Google Docs", "Google Drive", "Zoom"] },
    product: {
      source: "doc",
      text: "Báo cáo cá nhân 15 trang kèm ảnh chụp không gian làm việc chung trên Zalo, Google Docs, Google Drive và Zoom.",
    },
    reflection: {
      source: "doc",
      text: "Công cụ số chỉ phát huy hiệu quả khi đi kèm quy chuẩn vận hành rõ ràng, kỷ luật cá nhân và sự chủ động tương tác của từng thành viên.",
    },
    outcomes: {
      source: "doc",
      items: [
        "Theo báo cáo: hoàn thành các đầu việc cá nhân đúng hạn",
        "Nâng cao năng lực quản trị dữ liệu số và tư duy hệ thống",
        "Rèn kỹ năng điều phối làm việc nhóm trực tuyến",
      ],
    },
    features: [
      {
        kind: "pairs",
        title: "Ba thách thức, ba cách giải quyết",
        leftLabel: "Thách thức",
        rightLabel: "Giải pháp",
        pairs: [
          { left: "Nhiều người sửa một tệp làm ghi đè nội dung, xô lệch đề mục.", right: "Phân vùng theo người phụ trách, chuyển sang chế độ Đề xuất, khôi phục bằng Lịch sử phiên bản." },
          { left: "Phòng Zoom miễn phí giới hạn 40 phút, lịch học khác nhau.", right: "Gửi agenda trước ít nhất 4 giờ, chia 10 – 20 – 10 phút cho từng mục." },
          { left: "Tệp gửi rời rạc qua Zalo, dễ dùng nhầm bản cũ.", right: "Một nguồn dữ liệu duy nhất trên Drive, chỉ chia sẻ liên kết kèm mã phiên bản." },
        ],
      },
    ],
    figures: [
      fig(BAI4, 2, "Hồ sơ cá nhân trên các công cụ"),
      fig(BAI4, 3, "Tin nhắn ghim của nhóm"),
      fig(BAI4, 4, "Chia sẻ thư mục video"),
      fig(BAI4, 5, "Gửi liên kết phòng họp"),
      fig(BAI4, 6, "Trao đổi chọn chủ đề"),
      fig(BAI4, 7, "Thống nhất thời hạn"),
      fig(BAI4, 8, "Bảng phân công nhiệm vụ"),
      fig(BAI4, 9, "Cộng tác trên Google Docs"),
      fig(BAI4, 10, "Nhận xét và đề xuất chỉnh sửa"),
      fig(BAI4, 11, "Họp nhóm trên Zoom"),
      fig(BAI4, 12, "Phản hồi trong cuộc họp"),
      fig(BAI4, 14, "Phân cấp thư mục trên Drive"),
      fig(BAI4, 15, "Phân quyền truy cập"),
    ],
    links: [],
    missing: [],
  },
  {
    slug: BAI5,
    category: "academic",
    code: "Bài 5",
    theme: "Sáng tạo",
    title: "Sáng tạo nội dung với AI tạo sinh",
    summary: "Ngôn ngữ thị giác và màu sắc hoài niệm trong điện ảnh Việt Nam đương đại.",
    documentTitle: "Báo cáo dự án sáng tạo nội dung số với sự hỗ trợ của AI tạo sinh",
    date: "Tháng 10/2026",
    pages: 10,
    status: ["Tài liệu gốc", "AI tạo sinh"],
    profileNote: "Màu sắc hoài niệm trong điện ảnh Việt Nam và quy trình sáng tạo với AI tạo sinh.",
    intro: {
      source: "doc",
      text: "Dự án khám phá bảng màu và thủ pháp tạo hình hoài niệm trong điện ảnh Việt Nam, dành cho sinh viên nghệ thuật, truyền thông và công chúng trẻ 18–25 tuổi.",
    },
    objectives: {
      source: "brief",
      text: "Thành thạo việc sử dụng các công cụ AI tạo sinh để hỗ trợ quá trình sáng tạo nội dung số.",
    },
    task: {
      source: "brief",
      items: [
        "Chọn một dự án sáng tạo nội dung",
        "Dùng ít nhất 3 công cụ AI: văn bản, hình ảnh, thiết kế",
        "Ghi lại prompt, kết quả, chỉnh sửa và so sánh",
        "Phân tích vai trò, giới hạn và vấn đề đạo đức của AI",
      ],
    },
    process: { source: "doc", text: "Ba giai đoạn, mỗi giai đoạn giữ lại một phần và làm lại phần còn lại." },
    tools: { source: "doc", items: ["Google Gemini", "Midjourney / DALL-E", "Canva AI"] },
    product: {
      source: "doc",
      text: "Báo cáo 10 trang ghi lại quá trình thực hiện, so sánh 3 công cụ AI tạo sinh và infographic bảng màu hoài niệm trong điện ảnh Việt Nam.",
    },
    reflection: {
      source: "doc",
      text: "AI là chất xúc tác tư duy và trợ lý sản xuất, nhưng không có trải nghiệm sống hay ý đồ nghệ thuật. Rủi ro gồm ảo giác thông tin và đồng nhất hóa thẩm mỹ; người làm nội dung cần minh bạch, tôn trọng bản quyền và kiểm chứng.",
    },
    outcomes: {
      source: "doc",
      items: [
        "Quy trình chuyển sang “khởi tạo nhanh – thẩm định sâu – tái kiến trúc”",
        "Vai trò người làm dịch chuyển thành người điều phối và quyết định chất lượng",
        "Giữ nhật ký các phiên bản trung gian để kiểm soát chỉnh sửa",
      ],
    },
    features: [
      {
        kind: "steps",
        title: "Ba giai đoạn",
        steps: [
          { label: "Gemini", text: "Gợi ý 3 hướng phân tích. Giữ khung luận điểm, bỏ phần diễn giải chung chung và tự viết lại." },
          { label: "Midjourney / DALL-E", text: "4 phương án ảnh. Loại 2 ảnh sai chi tiết văn hóa, chọn 2 ảnh đạt ánh sáng và hạt phim." },
          { label: "Canva AI", text: "Lấy lưới bố cục, thay phông bị lỗi dấu, giảm 40% chữ, tự thêm thanh mã màu." },
        ],
      },
      {
        kind: "table",
        title: "So sánh ba công cụ",
        columns: ["Công cụ", "Đóng góp chính", "Hạn chế", "Tỷ lệ dùng ngay (ước tính)"],
        rows: [
          ["Google Gemini", "Phá bế tắc ý tưởng", "Khái quát, thiếu dẫn chứng phim", "30–35%"],
          ["Midjourney / DALL-E", "Hiện thực hóa ánh sáng, bảng màu", "Yếu về chi tiết văn hóa địa phương", "Khoảng 50%"],
          ["Canva AI", "Dựng khung lưới nhanh", "Lỗi dấu tiếng Việt, chữ dày", "Khoảng 40%"],
        ],
        note: "Các tỷ lệ trên là ước tính chủ quan trong báo cáo, không phải kết quả đo lường định lượng chính xác.",
      },
    ],
    figures: [
      fig(BAI5, 2, "Trao đổi ý tưởng với Google Gemini"),
      fig(BAI5, 3, "Bốn phương án hình ảnh theo prompt"),
      fig(BAI5, 4, "Hoàn thiện infographic trên Canva"),
    ],
    links: [],
    missing: [],
  },
  {
    slug: "bai-6",
    category: "academic",
    code: "Bài 6",
    theme: "Trách nhiệm",
    title: "Sử dụng AI có đạo đức và trách nhiệm",
    summary:
      "Bài tập tình huống nhân vật Hoàng Anh: sáu rủi ro khi dùng AI tạo sinh, sáu nguyên tắc cá nhân và infographic.",
    documentTitle: "Bài tập tình huống: Sử dụng AI có trách nhiệm trong học thuật",
    pages: 0,
    caveat:
      "Tình huống nhân vật Hoàng Anh (sinh viên năm 3, ngành Quản lý thông tin), liên hệ lý thuyết Chương 10.",
    status: ["Tài liệu gốc"],
    journeyLabel: "Nhân vật Hoàng Anh · 6 nguyên tắc cá nhân",
    intro: {
      source: "roleplay",
      text: "Bài tập tình huống nhân vật Hoàng Anh, sinh viên năm 3 ngành Quản lý thông tin, liên hệ lý thuyết Chương 10. Phân tích sáu khía cạnh rủi ro đạo đức khi dùng AI tạo sinh trong học tập và xây dựng sáu nguyên tắc cá nhân.",
    },
    objectives: {
      source: "brief",
      text: "Phát triển kỹ năng sử dụng AI có trách nhiệm và đạo đức trong học tập và nghiên cứu.",
    },
    task: {
      source: "brief",
      items: [
        "Nghiên cứu chính sách sử dụng AI của một trường đại học",
        "Thực hiện một nhiệm vụ học tập với sự hỗ trợ của AI và trích dẫn minh bạch",
        "Phân tích các vấn đề đạo đức",
        "Xây dựng 5–7 nguyên tắc cá nhân",
        "Tạo infographic “Sử dụng AI có trách nhiệm trong học thuật”",
      ],
    },
    process: {
      source: "roleplay",
      items: [
        "Mất tư duy độc lập: giao toàn bộ lập luận cho AI làm suy giảm năng lực riêng",
        "Không khai báo AI: dùng công cụ mà không ghi rõ phạm vi hỗ trợ",
        "Ảo giác thông tin (hallucination): AI đưa ra tên tác giả, số liệu, trích dẫn không có thật",
        "Rò rỉ dữ liệu & quyền riêng tư: nhập nội dung chưa công bố lên nền tảng thiếu kiểm soát",
        "Thiên lệch bối cảnh phương Tây: câu trả lời thiếu tư liệu và thực tiễn Việt Nam",
        "Lệ thuộc công nghệ: phụ thuộc kéo dài khiến kỹ năng gốc mai một",
      ],
    },
    tools: { source: "missing", text: "Bài làm gốc không ghi công cụ AI cụ thể đã dùng trong tình huống." },
    product: {
      source: "roleplay",
      text: "Phân tích sáu khía cạnh rủi ro đạo đức và đoạn phản tư nhấn mạnh rủi ro đánh mất tư duy độc lập; kèm sáu nguyên tắc cá nhân và infographic “Hỗ trợ tư duy, không thay thế tư duy”.",
    },
    reflection: {
      source: "roleplay",
      text: "Trong sáu rủi ro, rủi ro đáng lo nhất là đánh mất tư duy độc lập: khi mọi lập luận cốt lõi đều được giao cho AI, người học không còn cách kiểm tra xem điều gì là đúng. Vì vậy các nguyên tắc dưới đây đặt việc giữ chủ quyền tư duy lên hàng đầu và xem AI là chỗ dẫn, không phải người quyết.",
    },
    outcomes: {
      source: "roleplay",
      items: [
        "Nhận diện được sáu nhóm rủi ro đạo đức khi dùng AI tạo sinh",
        "Hiểu rằng minh bạch khai báo và kiểm chứng nguồn là hai thói quen bắt buộc",
        "Có khung nguyên tắc cá nhân để tự đánh giá trước khi nộp bài",
      ],
    },
    proposedPrinciples: [
      "Giữ chủ quyền tư duy — không giao toàn bộ lập luận cốt lõi cho AI.",
      "Minh bạch nguồn hỗ trợ — ghi công cụ, phạm vi và đóng góp cá nhân.",
      "Kiểm chứng chống ảo giác — đối chiếu tên tác giả, số liệu, trích dẫn với nguồn gốc.",
      "Bảo vệ dữ liệu & quyền riêng tư — không nhập dữ liệu chưa công bố hay thông tin nhạy cảm lên nền tảng thiếu kiểm soát.",
      "Hiệu chỉnh thiên lệch bối cảnh — bổ sung tư liệu, quy định và thực tiễn Việt Nam.",
      "Rèn năng lực không lệ thuộc — duy trì đọc gốc, tự viết và kiểm tra tư duy độc lập.",
    ],
    features: [
      {
        kind: "steps",
        title: "Khung bố cục infographic — “Hỗ trợ tư duy, không thay thế tư duy”",
        steps: [
          { label: "Khối 1", text: "Ba vùng ranh giới: Xanh (gợi ý, soát lỗi) · Vàng (tóm tắt có kiểm chứng, khai báo) · Đỏ (nộp nguyên bản, bịa nguồn, rò rỉ dữ liệu)." },
          { label: "Khối 2", text: "Lưới 2×3 giới thiệu sáu nguyên tắc cá nhân ở trên." },
          { label: "Khối 3", text: "Checklist 30 giây trước khi nộp bài." },
        ],
        note: "Bố cục tương ứng với infographic vector ở phần phụ lục.",
      },
    ],
    figures: [],
    links: [],
    missing: [],
  },
];
