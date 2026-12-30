# Project memory

## Product intent & audience

- Personal portfolio: "MY DIGITAL PORTFOLIO – A Journey of Learning"; imported from GitHub, live at https://journey-of-learning-portfolio.lovable.app/
- Owner is not a programmer: gives instructions in natural language; expects direct implementation with live preview and approval before major changes.
- Workflow rules (from user): never rebuild from scratch, never replace existing design, preserve all pages/content/images/assets/components; inspect first and report before big changes.
- Content is primarily in Vietnamese; site appears to document coursework ("Bài 1–6") and projects.

## Brand personality & voice

- Learning-journey narrative tone; content reflects a student/learner roadmap with explicit "waiting for document" placeholders rather than invented content.
- Contact page intentionally uses placeholders — do not invent email/social info.

## Visual design & UX direction

- Preserve existing design and component structure exactly; edits should blend with current styling rather than introduce a new visual language.
- Site structure (verified): 4 main pages — Home (Trang chủ), My Projects (Dự án, 9 projects: Bài 1–5, two extended projects, one supplementary project, Bài 6 placeholder), Skills & Reflection, Contact — plus a hidden PDF/print page.

## Decisions, constraints & rationale

- Framework: Vite + React; uses Bun for package management (npm has issues with Bun lockfile + overrides) — use Bun for install/build.
- Build, 6 automated tests (verifying document links, page previews, images exist), and lint all pass with 0 warnings.
- All 9 project documents (PDF + Word) and ~100 preview/figure images verified present; external links (DOI research papers, tourism sources, Spirited Away article) verified.
- Health check report delivered 2024-era turn: site matches published version; no broken links or missing files found.
- Intentional gaps kept as-is: Bài 6 waits for user's document; Bài 5 final article and Phú Yên infographic/video "not yet attached" until user provides them.

## Open questions & assumptions

- Awaiting user's next instruction: attach Bài 6 document, update contact details, or design tweaks.
- Assumption: Vietnamese is the intended content language; confirm before translating anything.
- Assumption: hidden PDF/print page should remain unlinked/hidden as designed.