import { createFileRoute } from "@tanstack/react-router";

import { PrintDocument } from "@/components/site/print-document";
import { pageHead } from "@/data/site";

export const Route = createFileRoute("/ban-in")({
  head: () => {
    const base = pageHead(
      "Bản PDF — My Digital Portfolio | Trịnh Thị Thùy Linh",
      "Toàn bộ portfolio trong một tài liệu để nộp học thuật.",
    );
    return { meta: [...base.meta, { name: "robots", content: "noindex" }] };
  },
  component: PrintDocument,
});
