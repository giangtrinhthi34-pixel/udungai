/** Where a statement comes from, so readers can tell fact from draft from gap. */
export type Source = "brief" | "doc" | "proposed" | "missing" | "roleplay";

export type Block = { source: Source; text?: string; items?: string[] };

export type Feature =
  | { kind: "table"; title: string; columns: string[]; rows: string[][]; note?: string }
  | { kind: "steps"; title: string; steps: { label: string; text: string }[]; note?: string }
  | {
      kind: "pairs";
      title: string;
      leftLabel: string;
      rightLabel: string;
      pairs: { left: string; right: string }[];
    }
  | { kind: "tree"; title: string; root: string; branches: { name: string; hint: string }[]; note?: string };

export type Category = "academic" | "extended";

export type Project = {
  slug: string;
  category: Category;
  /** Short label such as "Bài 1". */
  code: string;
  /** One word for the stage of the learning journey. */
  theme: string;
  title: string;
  summary: string;
  documentTitle?: string;
  date?: string;
  /** Number of preview pages; 0 means no document has been provided. */
  pages: number;
  /** Status tags shown on the project index, e.g. "Nêu trong tài liệu". */
  status: string[];
  /** Extra context shown under the status tags on the project index. */
  profileNote?: string;
  /** Label used in the journey table of contents, when it differs from the title. */
  journeyLabel?: string;
  /** A second uploaded document folded into this profile, such as the supplementary exercise. */
  extraDocuments?: { slug: string; title: string; pages: number }[];
  /** A warning readers must see before the content, such as simulated data. */
  caveat?: string;
  intro: Block;
  objectives: Block;
  task: Block;
  process: Block;
  tools: Block;
  product: Block;
  reflection: Block;
  outcomes: Block;
  /** Personal principles marked as proposals awaiting the owner's confirmation. */
  proposedPrinciples?: string[];
  features: Feature[];
  figures: { file: string; caption: string }[];
  links: { label: string; url: string }[];
  missing: string[];
};
