import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { isIndexable } from "./indexing";
import { landingPageFor, withLandingPage } from "./landingPages";

const read = (path: string) => readFileSync(path, "utf8");

describe("services with their own landing page", () => {
  it("lead to that page on the main site, in the visitor's language", () => {
    expect(landingPageFor("firmenwebsite-bis-5-seiten", "de")).toBe("https://tracht-digital.de/leistungen/webauftritt");
    expect(landingPageFor("business-website-up-to-5-pages", "en")).toBe("https://tracht-digital.de/en/services/web-presence");
    expect(landingPageFor("online-formular-statt-papier", "de")).toBe("https://tracht-digital.de/leistungen/prozessoptimierung");
  });

  it("leave every other product on its shop page", () => {
    expect(landingPageFor("website-wartung-12-monate", "de")).toBeNull();
    // A German slug is not looked up among the English ones.
    expect(landingPageFor("firmenwebsite-bis-5-seiten", "en")).toBeNull();
    const card = { slug: "website-wartung-12-monate", url: "/produkt/website-wartung-12-monate" };
    expect(withLandingPage(card, "de")).toBe(card);
  });

  it("point a card at the landing page", () => {
    const card = { slug: "onepager-website", url: "/produkt/onepager-website" };
    expect(withLandingPage(card, "de").url).toBe("https://tracht-digital.de/leistungen/webauftritt");
  });

  it("keep the product out of the sitemap and llms.txt", () => {
    expect(isIndexable({ slug: "onepager-website", editorialStatus: "published" })).toBe(false);
    expect(isIndexable({ slug: "one-page-website", editorialStatus: "published" })).toBe(false);
    expect(isIndexable({ slug: "website-wartung-12-monate", editorialStatus: "published" })).toBe(true);
  });

  it("answer 301 from both product routes, before any fetch", () => {
    for (const page of ["src/pages/produkt/[slug].astro", "src/pages/en/product/[slug].astro"]) {
      const source = read(page);
      expect(source, page).toMatch(/return Astro\.redirect\(landing, 301\)/);
      expect(source.indexOf("Astro.redirect(landing"), page).toBeLessThan(source.indexOf("await getProduct"));
    }
  });
});
