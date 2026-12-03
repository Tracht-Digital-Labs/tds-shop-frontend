import { _ as propertyHome } from "./siteKey_BMmxqUsl.mjs";
import { r as matchesPathPrefix, t as NEVER_CACHED } from "./noCache_CC856sQI.mjs";
// src/lib/landingPages.ts
/**
* Services that have their own landing page on tracht-digital.de
* (2026-12-02, asked for): for these the landing page is the ONE page. A card,
* the search and the product route all lead there; `/produkt/<slug>` answers
* 301, and the product is left out of the sitemap and llms.txt.
*
* Code-owned, like every destination: keyed by the product's slug in each
* language, valued by the landing page's path on the main site
* (tds-landingpage-frontend `lib/services/*.ts` and `lib/platforms/*.ts`).
* The landing page's home tiles carry the same mapping in its
* `lib/serviceProducts.ts`; change both together.
*/
var SERVICE_PAGES = {
	webauftritt: {
		de: "leistungen/webauftritt",
		en: "services/web-presence"
	},
	prozess: {
		de: "leistungen/prozessoptimierung",
		en: "services/process-optimization"
	},
	loesungen: {
		de: "leistungen/individuelle-loesungen",
		en: "services/tailored-solutions"
	},
	beratung: {
		de: "leistungen/beratung-konzeption",
		en: "services/consulting-planning"
	},
	wordpress: {
		de: "leistungen/wordpress",
		en: "services/wordpress"
	}
};
/** German slug, English slug, landing page. */
var PRODUCTS = [
	[
		"firmenwebsite-bis-5-seiten",
		"business-website-up-to-5-pages",
		"webauftritt"
	],
	[
		"onepager-website",
		"one-page-website",
		"webauftritt"
	],
	[
		"relaunch-konzept",
		"website-relaunch-plan",
		"webauftritt"
	],
	[
		"online-formular-statt-papier",
		"online-form-instead-of-paper",
		"prozess"
	],
	[
		"einen-ablauf-automatisieren",
		"automate-one-workflow",
		"prozess"
	],
	[
		"anfragen-automatisch-als-ticket",
		"enquiries-as-tickets",
		"prozess"
	],
	[
		"ablauf-analyse-ein-arbeitsablauf",
		"workflow-analysis-one-process",
		"prozess"
	],
	[
		"machbarkeitspruefung-schnittstelle",
		"integration-feasibility-check",
		"loesungen"
	],
	[
		"digital-check-fuer-ihren-betrieb",
		"digital-check-for-your-business",
		"beratung"
	],
	[
		"sicherheits-update-wordpress",
		"wordpress-security-update",
		"wordpress"
	]
];
var BY_SLUG = {
	de: new Map(PRODUCTS.map(([de, , page]) => [de, page])),
	en: new Map(PRODUCTS.map(([, en, page]) => [en, page]))
};
/** The landing page for a product slug, or `null` when the shop page is its page. */
function landingPageFor(slug, lang) {
	const page = BY_SLUG[lang].get(slug);
	return page ? `${propertyHome("main", lang)}${SERVICE_PAGES[page][lang]}` : null;
}
/** A product as a card links it: its landing page when it has one. */
function withLandingPage(product, lang) {
	const landing = landingPageFor(product.slug, lang);
	return landing ? {
		...product,
		url: landing
	} : product;
}
// src/lib/indexing.ts
function isIndexable(product) {
	if (!product) return false;
	if (landingPageFor(product.slug, "de") || landingPageFor(product.slug, "en")) return false;
	return product.editorialStatus === "published";
}
/**
* Paths that never belong in an index: everything never cached (basket,
* checkout, order, account, search, `/go/`, `/tds/`) plus the install page.
* Derived, so the two lists cannot drift apart.
*/
var NEVER_INDEXED = [...NEVER_CACHED, "/install"];
function isExcludedPath(pathname) {
	return matchesPathPrefix(pathname, NEVER_INDEXED);
}
export { withLandingPage as i, isIndexable as n, landingPageFor as r, isExcludedPath as t };
