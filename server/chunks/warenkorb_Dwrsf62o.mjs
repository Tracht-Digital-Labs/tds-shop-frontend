import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { N as renderTemplate, P as maybeRenderHead, T as renderComponent } from "./sequence_xhmhtB2d.mjs";
import "./compiler_DZskg6vx.mjs";
import { d as createComponent, l as translations, t as $$Layout } from "./Layout_aMNmLisf.mjs";
import { t as Cart } from "./Cart_cZqCQ2sH.mjs";
import { g as propertyContact, k as tx } from "./siteKey_GlZubjzr.mjs";
// src/pages/warenkorb.astro
var warenkorb_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Warenkorb,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
var $$Warenkorb = createComponent(($$result, $$props, $$slots) => {
	const t = tx("de").cart;
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": t.title,
		"description": t.emptyBody,
		"lang": "de",
		"noindex": true,
		"altUrl": "/en/cart"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<h1 class="shop-title">${t.title}</h1>${renderComponent($$result, "Cart", Cart, {
		"client:load": true,
		"lang": "de",
		"checkoutHref": "/kasse",
		"contactHref": propertyContact("de"),
		"contactLabel": translations.de.nav.cta,
		"client:component-hydration": "load",
		"client:component-path": "/src/components/Cart.tsx",
		"client:component-export": "default"
	})}` })}`;
}, "/src/pages/warenkorb.astro", void 0);
var $$file = "/home/runner/work/tds-shop-frontend/tds-shop-frontend/src/pages/warenkorb.astro";
var $$url = "/warenkorb";
// \0virtual:astro:page:src/pages/warenkorb@_@astro
var page = () => warenkorb_exports;
export { page };
