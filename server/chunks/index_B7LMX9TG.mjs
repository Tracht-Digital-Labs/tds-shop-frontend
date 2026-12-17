import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { N as renderTemplate, P as maybeRenderHead, T as renderComponent } from "./sequence_xhmhtB2d.mjs";
import "./compiler_DZskg6vx.mjs";
import { d as createComponent, t as $$Layout } from "./Layout_BzNTBbhs.mjs";
import { t as CheckoutForm } from "./CheckoutForm_DVhycqhC.mjs";
import { k as tx } from "./siteKey_Dfps4ElY.mjs";
// src/pages/en/checkout/index.astro
var checkout_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
var $$Index = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": "Checkout",
		"description": "Complete your order.",
		"lang": "en",
		"noindex": true,
		"altUrl": "/kasse"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<h1 class="shop-title">${tx("en").checkout.heading}</h1>${renderComponent($$result, "CheckoutForm", CheckoutForm, {
		"client:load": true,
		"lang": "en",
		"client:component-hydration": "load",
		"client:component-path": "/src/components/CheckoutForm.tsx",
		"client:component-export": "default"
	})}` })}`;
}, "/src/pages/en/checkout/index.astro", void 0);
var $$file = "/home/runner/work/tds-shop-frontend/tds-shop-frontend/src/pages/en/checkout/index.astro";
var $$url = "/en/checkout";
// \0virtual:astro:page:src/pages/en/checkout/index@_@astro
var page = () => checkout_exports;
export { page };
