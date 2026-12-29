import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { o as resolveOfferTarget, s as resolveShortLink } from "./content-api_7z383zQr.mjs";
import { C as isLang } from "./siteKey_s7ZdeU6n.mjs";
// src/pages/go/[id].ts
var _id__exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
/**
* The affiliate click redirect: `/go/<offer id>` for a product's offer,
* `/go/<slug>` for a partner link without a product. A slug never consists of
* digits alone, so the two cannot meet.
*
* Every partner link on every surface — this site, the journal's embedded
* product blocks, the customer portal's placement widget — points here rather
* than straight at the merchant. Three reasons, in order of how much they cost
* when ignored:
*
* 1. **The partner tag lives in one row.** Linking out directly bakes it into
*    every article, card and listing that ever mentioned the offer; changing a
*    tag then becomes a search-and-replace across three repositories and an
*    unknown number of published articles.
* 2. **The click is counted** — as a daily total, with no IP, no cookie and no
*    user id (see `ClickRepository`). Nothing here needs consent because
*    nothing here identifies anybody.
* 3. **The target is validated.** Only absolute http(s) URLs come back from the
*    API client, so a malformed row cannot turn this route into an open
*    redirect on our own domain.
*
* Never cached, never indexed: `middleware.ts` sets `no-store` for `/go/`,
* `robots.txt` disallows it, and the response carries `X-Robots-Tag` as well —
* a redirect has no body to put a meta tag in.
*/
var GET = async ({ params, url }) => {
	const key = params.id ?? "";
	const notFound = new Response("Not found", {
		status: 404,
		headers: {
			"cache-control": "no-store",
			"x-robots-tag": "noindex, nofollow"
		}
	});
	if (!/^[a-z0-9-]{1,64}$/.test(key)) return notFound;
	const langParam = url.searchParams.get("lang");
	const target = /^\d+$/.test(key) ? await resolveOfferTarget(Number(key), {
		source: url.searchParams.get("source") ?? "shop",
		placement: url.searchParams.get("placement"),
		lang: isLang(langParam) ? langParam : "de"
	}) : await resolveShortLink(key);
	if (!target) return notFound;
	return new Response(null, {
		status: 302,
		headers: {
			location: target,
			"cache-control": "no-store",
			"x-robots-tag": "noindex, nofollow",
			"referrer-policy": "no-referrer"
		}
	});
};
// \0virtual:astro:page:src/pages/go/[id]@_@ts
var page = () => _id__exports;
export { page };
