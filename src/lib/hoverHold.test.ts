import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/**
 * A control that lifts on hover holds its resting area (tds-shared
 * `base/hover-hold.css`), or it loses the pointer at its edge and flickers.
 */
describe("hover hold", () => {
  it("marks the shop's own lifting controls", () => {
    const catalogue = readFileSync(new URL("../components/Catalogue.astro", import.meta.url), "utf8");
    for (const control of ["shop-chip", "shop-hero__cat", "shop-soon__link"]) {
      expect(catalogue).toContain(`class="${control} tds-hover-hold"`);
      expect(catalogue).not.toContain(`class="${control}"`);
    }
  });
});
