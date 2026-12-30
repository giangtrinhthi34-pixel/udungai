/**
 * Dữ liệu nghiên cứu, kiểm chứng và tư liệu ảnh thực tế bổ sung cho portfolio.
 */

export type VerificationStatus = "verified" | "partial" | "blocked";

export type VerifiedReference = {
  index: number;
  harvard: string;
  url: string;
  status: VerificationStatus;
  statusLabel: string;
  note: string;
};

export const bai2HarvardRefs: VerifiedReference[] = [
  {
    index: 1,
    harvard:
      "Riley, R., Baker, D. and Van Doren, C.S. (1998) ‘Movie induced tourism’, Annals of Tourism Research, 25(4), pp. 919–935. doi:10.1016/S0160-7383(98)00045-0.",
    url: "https://doi.org/10.1016/S0160-7383(98)00045-0",
    status: "partial",
    statusLabel: "Bài báo khoa học",
    note: "Elsevier · Annals of Tourism Research.",
  },
  {
    index: 2,
    harvard:
      "Hudson, S. and Ritchie, J.R.B. (2006) ‘Promoting destinations via film tourism: An empirical identification of supporting marketing initiatives’, Journal of Travel Research, 44(4), pp. 387–396. doi:10.1177/0047287506286720.",
    url: "https://doi.org/10.1177/0047287506286720",
    status: "partial",
    statusLabel: "Bài báo khoa học",
    note: "SAGE · Journal of Travel Research.",
  },
  {
    index: 3,
    harvard:
      "Hudson, S., Wang, Y. and Moreno Gil, S. (2011) ‘The influence of a film on destination image and the desire to travel: A cross-cultural comparison’, International Journal of Tourism Research, 13(2), pp. 177–190. doi:10.1002/jtr.808.",
    url: "https://doi.org/10.1002/jtr.808",
    status: "partial",
    statusLabel: "Bài báo khoa học",
    note: "Bản trực tuyến 2010, bản in tập 13(2) năm 2011 (Wiley).",
  },
  {
    index: 4,
    harvard:
      "Hahm, J. and Wang, Y. (2011) ‘Film-induced tourism as a vehicle for destination marketing: Is it worth the efforts?’, Journal of Travel & Tourism Marketing, 28(2), pp. 165–179. doi:10.1080/10548408.2011.546209.",
    url: "https://doi.org/10.1080/10548408.2011.546209",
    status: "partial",
    statusLabel: "Bài báo khoa học",
    note: "Taylor & Francis · Journal of Travel & Tourism Marketing.",
  },
  {
    index: 5,
    harvard:
      "Quintal, V. and Phau, I. (2015) ‘The role of movie images and its impact on destination choice’, Tourism Review, 70(2), pp. 97–115. doi:10.1108/TR-03-2014-0009.",
    url: "https://doi.org/10.1108/TR-03-2014-0009",
    status: "partial",
    statusLabel: "Bài báo khoa học",
    note: "Emerald · Tourism Review.",
  },
  {
    index: 6,
    harvard:
      "Beeton, S. (2016) Film-Induced Tourism. Bristol: Multilingual Matters. ISBN: 978-1-84541-585-3. doi:10.21832/9781845415853.",
    url: "https://doi.org/10.21832/9781845415853",
    status: "verified",
    statusLabel: "Sách chuyên khảo",
    note: "Multilingual Matters (2016).",
  },
  {
    index: 7,
    harvard:
      "Dela Cruz, J.A. and Lacap, J.P. (2023) ‘Film-induced effects and intention to visit: The intervening role of country image of South Korea’, Advances in Hospitality and Tourism Research (AHTR), 11(1), pp. 1–27. doi:10.30519/ahtr.1032405.",
    url: "https://doi.org/10.30519/ahtr.1032405",
    status: "verified",
    statusLabel: "Bài báo khoa học",
    note: "Truy cập mở.",
  },
  {
    index: 8,
    harvard:
      "Luong, T.-B. (2024) ‘The moderating role of e-word of mouth in the relationships between destination source credibility, awareness, attachment, travel motivation, and travel intention: A case study of Vietnamese film tourism’, International Journal of Tourism Research, 26(4), e2729. doi:10.1002/jtr.2729.",
    url: "https://doi.org/10.1002/jtr.2729",
    status: "partial",
    statusLabel: "Bài báo khoa học",
    note: "Mã bài báo điện tử: e2729 (Wiley).",
  },
  {
    index: 9,
    harvard:
      "Northey, G., Pham, H.H., Gallagher, C., D’Alessandro, S., Minh Thu, P.T., Tran, Q.H.M. and Dương, T.T.-T. (2025) ‘The impact of film factors on destination image and travel intention: A comparative study between Vietnamese and Korean film industry’, Australasian Marketing Journal, 14413582251400778. doi:10.1177/14413582251400778.",
    url: "https://doi.org/10.1177/14413582251400778",
    status: "partial",
    statusLabel: "Bài báo khoa học",
    note: "Australasian Marketing Journal (SAGE). Đăng trực tuyến 29/12/2025.",
  },
  {
    index: 10,
    harvard:
      "Viet Nam National Authority of Tourism (2016) The unique beauty of nature at Mon Beach, 7 July. Available at: https://vietnamtourism.vn/en/index.php/news/items/11226.",
    url: "https://vietnamtourism.vn/en/index.php/news/items/11226",
    status: "verified",
    statusLabel: "Nguồn mở chính thức",
    note: "Cổng thông tin Cục Du lịch Quốc gia Việt Nam.",
  },
  {
    index: 11,
    harvard:
      "Viet Nam National Authority of Tourism (2022) Phu Yen – A rising star of this summer, 28 June. Available at: https://vietnamtourism.gov.vn/en/printer/17390?type=1.",
    url: "https://vietnamtourism.gov.vn/en/printer/17390?type=1",
    status: "verified",
    statusLabel: "Nguồn mở chính thức",
    note: "Bản trình bày chuẩn: vietnamtourism.gov.vn/en/post/17390.",
  },
];

export type PolicyReference = {
  organization: string;
  docType: string;
  document: string;
  url: string;
  accessNote: string;
  highlights: string[];
};

export const bai6PolicyReferences: PolicyReference[] = [
  {
    organization: "Đại học Quốc gia Hà Nội (ĐHQGHN)",
    docType: "Học phần bắt buộc",
    document: "Học phần VNU1001 “Nhập môn công nghệ số và ứng dụng trí tuệ nhân tạo”",
    url: "https://vnu.edu.vn/",
    accessNote: "Cổng thông tin chính thức",
    highlights: [
      "Tích hợp chuẩn năng lực số theo Thông tư 02/2025/TT-BGDĐT cho sinh viên đại học chính quy từ khóa 2025.",
      "Bao gồm nội dung an toàn, bảo mật, đạo đức số và liêm chính học thuật khi sử dụng AI.",
    ],
  },
  {
    organization: "Trường ĐH KHXH&NV, ĐHQGHN (VNU-USSH)",
    docType: "Khung năng lực AI",
    document: "Khung năng lực trí tuệ nhân tạo dành cho sinh viên (AILFS 1.0, 01/10/2025)",
    url: "https://ussh.vnu.edu.vn/",
    accessNote: "Cổng thông tin chính thức",
    highlights: [
      "Phát triển năng lực công nghệ gắn liền với giá trị nhân văn và trách nhiệm xã hội.",
      "Định hướng sinh viên hiểu bản chất AI, giữ tư duy phản biện, không lệ thuộc công nghệ.",
    ],
  },
  {
    organization: "UNESCO (2023)",
    docType: "Hướng dẫn quốc tế",
    document: "Guidance for generative AI in education and research (ISBN 978-92-3-100612-8)",
    url: "https://doi.org/10.54675/EWZM9535",
    accessNote: "DOI · unesdoc.unesco.org",
    highlights: [
      "Lấy con người làm trung tâm: bảo vệ quyền chủ thể (human agency), không thay thế người học.",
      "Đề cao bảo vệ dữ liệu riêng tư, liêm chính học thuật và đa dạng văn hóa – ngôn ngữ.",
    ],
  },
  {
    organization: "University of Oxford",
    docType: "Hướng dẫn học tập",
    document: "AI use in academic study & assessment guidance",
    url: "https://www.ox.ac.uk/students/academic/guidance/skills/ai-study",
    accessNote: "Cổng hướng dẫn chính thức",
    highlights: [
      "Phân biệt dùng AI hỗ trợ rèn kỹ năng với hành vi nộp sản phẩm AI không khai báo.",
      "Yêu cầu minh bạch trích dẫn và tuân thủ quy định riêng của từng học phần.",
    ],
  },
];

export type PolicyAlignmentRow = {
  principle: string;
  vnuAlignment: string;
  unescoAlignment: string;
  gapOrAction: string;
};

export const bai6PolicyAlignment: PolicyAlignmentRow[] = [
  {
    principle: "01. Giữ chủ quyền tư duy",
    vnuAlignment: "Phù hợp định hướng VNU-USSH (AILFS 1.0) về tư duy phản biện và vai trò làm chủ của người học.",
    unescoAlignment: "Trực tiếp phản ánh trụ cột bảo vệ human agency của UNESCO (2023).",
    gapOrAction: "Bổ sung bài tập tự viết có nhật ký sửa bản nháp.",
  },
  {
    principle: "02. Minh bạch nguồn hỗ trợ",
    vnuAlignment: "Gắn với yêu cầu liêm chính học thuật trong VNU1001 và đối chiếu nguồn tại VNU-LIC.",
    unescoAlignment: "Khớp khuyến nghị cập nhật chuẩn đạo đức và đánh giá học thuật trong kỷ nguyên GenAI.",
    gapOrAction: "Khai báo 3 dòng (công cụ · phạm vi · đóng góp cá nhân).",
  },
  {
    principle: "03. Kiểm chứng chống ảo giác",
    vnuAlignment: "Tương thích hướng dẫn đối soát độc lập chống AI hallucination của VNU-LIC.",
    unescoAlignment: "Phù hợp nguyên tắc đánh giá nghiêm ngặt độ tin cậy của công cụ GenAI.",
    gapOrAction: "Luôn mở nguồn gốc/DOI (như quy trình tại Bài 2).",
  },
  {
    principle: "04. Bảo vệ quyền riêng tư",
    vnuAlignment: "Trùng khớp nội dung an toàn và bảo mật dữ liệu trong chương trình VNU1001.",
    unescoAlignment: "Đáp ứng khuyến nghị ưu tiên bảo vệ dữ liệu người học của UNESCO (2023).",
    gapOrAction: "Không nhập dữ liệu cá nhân hay khảo sát chưa công bố.",
  },
  {
    principle: "05. Hiệu chỉnh thiên lệch bối cảnh",
    vnuAlignment: "Bám sát tinh thần nhân văn và bản sắc giáo dục Việt Nam trong AILFS 1.0.",
    unescoAlignment: "Tương ứng trụ cột bảo vệ đa dạng ngôn ngữ và văn hóa trước thiên lệch LLM.",
    gapOrAction: "Chủ động đối chiếu tài liệu và thực tiễn Việt Nam.",
  },
  {
    principle: "06. Rèn năng lực không lệ thuộc",
    vnuAlignment: "Khớp cảnh báo của giảng viên USSH về nguy cơ lệ thuộc công nghệ.",
    unescoAlignment: "Giữ AI ở vai trò trợ lý đồng hành thay vì thay thế tư duy.",
    gapOrAction: "Duy trì đọc gốc và tự phản biện trước khi nộp bài.",
  },
];

export const bai5FilmReferences = [
  {
    title: "Mùi đu đủ xanh",
    director: "Trần Anh Hùng",
    year: "1993",
    paletteNote: "Sắc xanh lá dịu, nắng vàng xuyên kẽ lá, gỗ nâu tĩnh lặng.",
  },
  {
    title: "Mùa len trâu",
    director: "Nguyễn Võ Nghiêm Minh",
    year: "2004",
    paletteNote: "Phù sa đục, trời xám giông bão, cỏ khô hoang hoải.",
  },
  {
    title: "Tôi thấy hoa vàng trên cỏ xanh",
    director: "Victor Vũ",
    year: "2015",
    paletteNote: "Xanh thảo nguyên, vàng nắng hè, nâu mái tranh quê thập niên 1980.",
  },
  {
    title: "Mắt biếc",
    director: "Victor Vũ",
    year: "2019",
    paletteNote: "Xanh rêu trầm, hồng ô môi dịu, ngói rêu cổ kính.",
  },
  {
    title: "Người vợ cuối cùng",
    director: "Victor Vũ",
    year: "2023",
    paletteNote: "Nâu sồng dân dã, chàm tối nội thất, vàng lúa trầm.",
  },
];

export type PhuYenPhoto = {
  id: string;
  title: string;
  location: string;
  src: string;
  width: number;
  height: number;
  caption: string;
  credit: string;
  sourceUrl: string;
};

export const phuYenPhotoGallery: PhuYenPhoto[] = [
  {
    id: "ganh-da-dia",
    title: "Ghềnh Đá Đĩa",
    location: "An Ninh Đông, Tuy An",
    src: "/images/phu-yen/ganh-da-dia.jpg",
    width: 1280,
    height: 853,
    caption: "Các khối đá bazan hình lăng trụ xếp chồng sát mép biển, tạo cấu trúc địa chất hiếm gặp tại Việt Nam.",
    credit: "Ảnh: Đông Hồ · CC BY-SA 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:G%C3%A0nh_%C4%90%C3%A1_%C4%90%C4%A9a_-_Ph%C3%BA_Y%C3%AAn.jpg",
  },
  {
    id: "mui-dien",
    title: "Mũi Điện – Hải đăng Đại Lãnh",
    location: "Hòa Tâm, Đông Hòa",
    src: "/images/phu-yen/mui-dien.jpg",
    width: 500,
    height: 375,
    caption: "Điểm đón bình minh sớm trên bờ biển Nam Trung Bộ với triền đá nhô ra vịnh và bãi cát Bãi Môn bên dưới.",
    credit: "Ảnh: Heromanmax · CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Mui_Dien.jpg",
  },
  {
    id: "mang-lang",
    title: "Nhà thờ Mằng Lăng",
    location: "An Thạch, Tuy An",
    src: "/images/phu-yen/mang-lang.jpg",
    width: 1280,
    height: 849,
    caption: "Công trình kiến trúc Gothic cổ xây dựng từ cuối thế kỷ XIX, gắn liền với lịch sử chữ Quốc ngữ.",
    credit: "Ảnh: Đông Hồ · CC BY-SA 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Nh%C3%A0_th%E1%BB%9D_M%E1%BA%B1ng_L%C4%83ng_-_Ph%C3%BA_Y%C3%AAn.jpg",
  },
];

export const phuYenVerifiedReferences = [
  {
    label: "Cục Du lịch Quốc gia Việt Nam — “Phu Yen – A rising star of this summer” (28/06/2022)",
    url: "https://vietnamtourism.gov.vn/en/post/17390",
    license: "Cổng thông tin chính thức",
  },
  {
    label: "Cục Du lịch Quốc gia Việt Nam — “The unique beauty of nature at Mon Beach” (07/07/2016)",
    url: "https://vietnamtourism.vn/en/index.php/news/items/11226",
    license: "Cổng thông tin chính thức",
  },
  {
    label: "Wikimedia Commons — Gành Đá Đĩa - Phú Yên (Đông Hồ)",
    url: "https://commons.wikimedia.org/wiki/File:G%C3%A0nh_%C4%90%C3%A1_%C4%90%C4%A9a_-_Ph%C3%BA_Y%C3%AAn.jpg",
    license: "CC BY-SA 2.0",
  },
  {
    label: "Wikimedia Commons — Mui Dien (Heromanmax)",
    url: "https://commons.wikimedia.org/wiki/File:Mui_Dien.jpg",
    license: "CC BY-SA 3.0",
  },
  {
    label: "Wikimedia Commons — Nhà thờ Mằng Lăng - Phú Yên (Đông Hồ)",
    url: "https://commons.wikimedia.org/wiki/File:Nh%C3%A0_th%E1%BB%9D_M%E1%BA%B1ng_L%C4%83ng_-_Ph%C3%BA_Y%C3%AAn.jpg",
    license: "CC BY-SA 2.0",
  },
];
