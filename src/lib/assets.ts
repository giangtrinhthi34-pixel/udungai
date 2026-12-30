const assetPaths = Object.keys(import.meta.glob("/src/assets/docs/**/*.asset.json"));

const byName = new Map(
  assetPaths.map((fullPath) => {
    const rel = fullPath.slice("/src/assets/docs/".length, -".asset.json".length);
    const filename = rel.slice(rel.lastIndexOf("/") + 1);
    return [filename, `/docs/${rel}`];
  }),
);

/** Local relative URL of a bundled document, page preview or figure, looked up by file name. */
export function asset(name: string): string {
  const url = byName.get(name);
  if (!url) throw new Error(`Missing asset: ${name}`);
  return url;
}

export const pageImage = (slug: string, page: number) =>
  asset(`${slug}-trang-${String(page).padStart(2, "0")}.webp`);
