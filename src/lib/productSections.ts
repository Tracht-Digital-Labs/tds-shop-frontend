/**
 * The description of an own service, grouped by its known headings.
 *
 * Every own product body is written in the same four parts ("Das ist
 * enthalten", "So läuft es ab", "Nicht enthalten", "Gut zu wissen"; the shop
 * package's seed tests hold that). Each gets its own treatment on the product
 * page: the scope as a checked card, the steps as a sequence, the exclusions
 * quieter. CSS cannot select a heading by its text, so the rendered HTML is
 * cut at its `<h2>`s and each part wrapped in a `<section data-part>`.
 *
 * The input is `renderMarkdown` output (escaped before transformed), so the
 * cut only ever sees the renderer's own `<h2>` tags. A heading this map does
 * not know becomes `data-part="other"` and keeps the plain prose style.
 */
export type ProductPart = "included" | "steps" | "excluded" | "notes" | "other";

const PARTS: Record<string, ProductPart> = {
  "das ist enthalten": "included",
  "what is included": "included",
  "so läuft es ab": "steps",
  "how it works": "steps",
  "nicht enthalten": "excluded",
  "not included": "excluded",
  "gut zu wissen": "notes",
  "good to know": "notes",
};

const HEADING = /<h2\b[^>]*>([\s\S]*?)<\/h2>/g;

/** The part a heading names, by its visible text. */
export function partOf(headingHtml: string): ProductPart {
  const text = headingHtml
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .trim()
    .toLowerCase();
  return PARTS[text] ?? "other";
}

/** Wrap each `<h2>` and what follows it up to the next `<h2>` in a section. */
export function sectionize(html: string): string {
  const starts = [...html.matchAll(HEADING)].map((m) => ({ at: m.index!, heading: m[1]! }));
  if (starts.length === 0) return html;

  const intro = html.slice(0, starts[0]!.at);
  const sections = starts.map(({ at, heading }, i) => {
    const end = i + 1 < starts.length ? starts[i + 1]!.at : html.length;
    return `<section class="shop-part" data-part="${partOf(heading)}">${html.slice(at, end).trim()}</section>`;
  });
  return (intro.trim() ? `${intro.trim()}\n` : "") + sections.join("\n");
}
