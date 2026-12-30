const pdfPaths = Object.keys(import.meta.glob("/public/*.pdf"));

/** Local relative URL of a prebuilt portfolio PDF, when present in /public/. */
export const portfolioPdfUrl: string | undefined = pdfPaths[0]?.slice("/public".length);
