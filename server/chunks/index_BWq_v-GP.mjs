import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { N as renderTemplate, P as maybeRenderHead, T as renderComponent } from "./sequence_xhmhtB2d.mjs";
import "./compiler_DZskg6vx.mjs";
import { d as createComponent, t as $$Layout } from "./Layout_aMNmLisf.mjs";
import { t as CheckoutForm } from "./CheckoutForm_BlKKQ1Yl.mjs";
import { k as tx } from "./siteKey_GlZubjzr.mjs";
// src/pages/kasse/index.astro
var kasse_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
var $$Index = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": "Kasse",
		"description": "Bestellung abschließen.",
		"lang": "de",
		"noindex": true,
		"altUrl": "/en/checkout"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<h1 class="shop-title">${tx("de").checkout.heading}</h1>${renderComponent($$result, "CheckoutForm", CheckoutForm, {
		"client:load": true,
		"lang": "de",
		"client:component-hydration": "load",
		"client:component-path": "/src/components/CheckoutForm.tsx",
		"client:component-export": "default"
	})}` })}`;
}, "/src/pages/kasse/index.astro", void 0);
var $$file = "/home/runner/work/tds-shop-frontend/tds-shop-frontend/src/pages/kasse/index.astro";
var $$url = "/kasse";
// \0virtual:astro:page:src/pages/kasse/index@_@astro
var page = () => kasse_exports;
export { page };
