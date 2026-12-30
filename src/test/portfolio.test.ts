import { describe, expect, it } from "vitest";

import { findProject, projects, projectsIn } from "@/data/projects";
import {
  bai2HarvardRefs,
  bai5FilmReferences,
  bai6PolicyAlignment,
  bai6PolicyReferences,
  phuYenPhotoGallery,
  phuYenVerifiedReferences,
} from "@/data/research-supplements";
import { skills, transparencyRows } from "@/data/skills";
import { asset, pageImage } from "@/lib/assets";

describe("owner's final 2-tier portfolio classification", () => {
  it("lists 6 core profiles (Bài 1–6) with DU_LIEU_CA_NHAN folded into Bài 1 and Bài 6 marked as roleplay", () => {
    expect(projectsIn("academic").map((p) => p.code)).toEqual([
      "Bài 1",
      "Bài 2",
      "Bài 3",
      "Bài 4",
      "Bài 5",
      "Bài 6",
    ]);
    const one = findProject("quan-ly-tep-thu-muc");
    expect(one?.extraDocuments?.map((d) => d.slug)).toContain("du-lieu-ca-nhan");
    const six = findProject("bai-6");
    expect(six?.caveat).toContain("Hoàng Anh");
    expect(six?.proposedPrinciples?.length).toBe(6);
  });

  it("keeps Phú Yên and the simulated survey as the 2 extended projects", () => {
    expect(projectsIn("extended").map((p) => p.slug)).toEqual([
      "phu-yen-da-phuong-tien",
      "mang-xa-hoi-sinh-vien",
    ]);
  });

  it("exposes 4 skill groups and an 8-row transparency table", () => {
    expect(skills.length).toBe(4);
    expect(transparencyRows.length).toBe(8);
  });

  it("includes verified research supplements and corrected Bài 2 journal metadata", () => {
    expect(bai2HarvardRefs.length).toBe(11);
    expect(bai2HarvardRefs[8]?.harvard).toContain("Australasian Marketing Journal");
    expect(bai6PolicyReferences.length).toBe(4);
    expect(bai6PolicyAlignment.length).toBe(6);
    expect(bai5FilmReferences.length).toBe(5);
    expect(phuYenPhotoGallery.length).toBe(3);
    expect(phuYenPhotoGallery.every((p) => p.src.startsWith("/images/phu-yen/"))).toBe(true);
    expect(JSON.stringify(phuYenPhotoGallery)).not.toContain("dam-o-loan");
    expect(phuYenVerifiedReferences.length).toBe(5);
  });
});

describe("content safety and evidence", () => {
  it("publishes no student ID and marks the simulated survey data", () => {
    expect(
      JSON.stringify([
        projects,
        skills,
        transparencyRows,
        bai2HarvardRefs,
        bai6PolicyReferences,
        bai6PolicyAlignment,
        bai5FilmReferences,
        phuYenVerifiedReferences,
      ]),
    ).not.toContain("25030355");
    expect(findProject("mang-xa-hoi-sinh-vien")?.caveat).toContain("giả định");
  });

  it("has every document, supplementary document, page preview and figure it links to", () => {
    for (const project of projects) {
      if (project.pages) {
        expect(() => asset(`${project.slug}.pdf`)).not.toThrow();
        expect(() => asset(`${project.slug}.docx`)).not.toThrow();
      }
      for (let page = 1; page <= project.pages; page++) {
        expect(() => pageImage(project.slug, page)).not.toThrow();
      }
      for (const extra of project.extraDocuments ?? []) {
        expect(() => asset(`${extra.slug}.pdf`)).not.toThrow();
        expect(() => asset(`${extra.slug}.docx`)).not.toThrow();
        for (let page = 1; page <= extra.pages; page++) {
          expect(() => pageImage(extra.slug, page)).not.toThrow();
        }
      }
      for (const figure of project.figures) {
        expect(() => asset(figure.file)).not.toThrow();
      }
    }
    for (const skill of skills) {
      for (const item of skill.evidence) expect(findProject(item.slug)).toBeDefined();
    }
  });
});
