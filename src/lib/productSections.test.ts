import { describe, expect, it } from "vitest";
import { renderMarkdown } from "@tracht-digital-labs/tds-shared/markdown";
import { partOf, sectionize } from "./productSections";

const body = renderMarkdown(
  "Intro.\n\n## Das ist enthalten\n\n- A\n- B\n\n## So läuft es ab\n\n1. Eins\n2. Zwei\n\n## Nicht enthalten\n\n- X\n\n## Gut zu wissen\n\nText.",
);

describe("the parts of an own service's description", () => {
  it("names the four seeded headings in both languages", () => {
    expect(["Das ist enthalten", "What is included"].map((h) => partOf(`<h2>${h}</h2>`))).toEqual(["included", "included"]);
    expect(partOf("<h2>So läuft es ab</h2>")).toBe("steps");
    expect(partOf("<h2>Not included</h2>")).toBe("excluded");
    expect(partOf("<h2>Gut zu wissen</h2>")).toBe("notes");
  });

  it("keeps an unknown heading as plain prose", () => {
    expect(partOf("<h2>Was uns überzeugt</h2>")).toBe("other");
  });

  it("wraps each heading with its content and keeps the intro outside", () => {
    const html = sectionize(body);
    expect(html.startsWith("<p>Intro.</p>")).toBe(true);
    expect(html.match(/<section class="shop-part" data-part="[a-z]+">/g)).toHaveLength(4);
    expect(html).toMatch(/data-part="steps"><h2>So läuft es ab<\/h2>\s*<ol>/);
    expect(html).toMatch(/data-part="notes"><h2>Gut zu wissen<\/h2>\s*<p>Text\.<\/p><\/section>$/);
  });

  it("leaves a body without headings untouched", () => {
    expect(sectionize("<p>Nur Text.</p>")).toBe("<p>Nur Text.</p>");
  });
});
