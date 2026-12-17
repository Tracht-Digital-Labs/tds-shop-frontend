import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { N as renderTemplate, T as renderComponent } from "./sequence_xhmhtB2d.mjs";
import { d as createComponent } from "./Layout_aMNmLisf.mjs";
import { t as createAstro } from "./compiler_DZskg6vx.mjs";
import { t as $$OrderPage } from "./OrderPage_DmjI5HkH.mjs";
// src/pages/en/order/[token].astro
var _token__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Token,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
createAstro("https://shop.tracht-digital.de");
var $$Token = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Token;
	const token = String(Astro.params.token ?? "").trim();
	if (!/^[a-f0-9]{32}$/.test(token)) return Astro.rewrite("/404");
	return renderTemplate`${renderComponent($$result, "OrderPage", $$OrderPage, {
		"lang": "en",
		"token": token
	})}`;
}, "/src/pages/en/order/[token].astro", void 0);
var $$file = "/home/runner/work/tds-shop-frontend/tds-shop-frontend/src/pages/en/order/[token].astro";
var $$url = "/en/order/[token]";
// \0virtual:astro:page:src/pages/en/order/[token]@_@astro
var page = () => _token__exports;
export { page };
