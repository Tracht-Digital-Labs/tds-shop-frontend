import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { T as renderComponent, j as renderTemplate } from "./sequence_BcR3-AIg.mjs";
import { d as createComponent } from "./Layout_DgmyTJjm.mjs";
import { t as createAstro } from "./compiler_DtAK70AE.mjs";
import { t as $$ProductPage } from "./ProductPage_DqcN0pj0.mjs";
import { n as getProduct } from "./content-api_DkSHUHOp.mjs";
import { r as landingPageFor } from "./indexing_B1yWhFOv.mjs";
// src/pages/en/product/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
createAstro("https://shop.tracht-digital.de");
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const slug = String(Astro.params.slug ?? "").trim();
	if (!/^[a-z0-9-]{2,120}$/.test(slug)) return Astro.rewrite("/404");
	const landing = landingPageFor(slug, "en");
	if (landing) return Astro.redirect(landing, 301);
	const product = await getProduct(slug, "en");
	if (!product) return Astro.rewrite("/404");
	return renderTemplate`${renderComponent($$result, "ProductPage", $$ProductPage, {
		"lang": "en",
		"product": product
	})}`;
}, "/home/runner/work/tds-shop-frontend/tds-shop-frontend/src/pages/en/product/[slug].astro", void 0);
var $$file = "/home/runner/work/tds-shop-frontend/tds-shop-frontend/src/pages/en/product/[slug].astro";
var $$url = "/en/product/[slug]";
// \0virtual:astro:page:src/pages/en/product/[slug]@_@astro
var page = () => _slug__exports;
export { page };
