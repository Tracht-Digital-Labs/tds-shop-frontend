import { A as renderSlot, E as Fragment$2, F as renderHead, I as addAttribute, L as unescapeHTML, N as renderTemplate, P as maybeRenderHead, R as createRenderInstruction, T as renderComponent, Ut as InvalidComponentArgs, jt as AstroError } from "./sequence_CLppbDMo.mjs";
import { t as createAstro } from "./compiler_aKh9cCSD.mjs";
import { t as apiBase$1 } from "./connection_DJlBOoUW.mjs";
import { O as productPath, S as homePath, T as legalPath, b as categoryName, f as canonical, g as propertyContact, h as siteLinks, k as tx, m as site, p as pageTitle, v as propertyNav, x as categoryPath } from "./siteKey_Cgb7dDcS.mjs";
import { n as LEGAL_TITLES, t as LEGAL_KEYS } from "./legal_DLGL__nK.mjs";
import { a as serializeJsonLd } from "./chunk-KFV6H645_CS9nEHSY.mjs";
import { i as listCategories, r as listAllProducts } from "./content-api_BCLmEAtG.mjs";
import { r as landingPageFor, t as isExcludedPath } from "./indexing_DbmmXkEN.mjs";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { flushSync } from "react-dom";
// node_modules/@astrojs/runtime/dist/internal/server/astro-component.js
function baseCreateComponent(cb, moduleId, propagation) {
	const name = moduleId?.split("/").pop()?.replace(".astro", "") ?? "";
	const fn = function(result, props, slots) {
		if (arguments.length !== 3 || !result || typeof result !== "object") throw new AstroError({
			...InvalidComponentArgs,
			message: InvalidComponentArgs.message(name)
		});
		return cb(result, props, slots);
	};
	Object.defineProperty(fn, "name", {
		value: name,
		writable: false
	});
	fn.isAstroComponentFactory = true;
	fn.moduleId = moduleId;
	fn.propagation = propagation;
	return fn;
}
function createComponentWithOptions(opts) {
	return baseCreateComponent(opts.factory, opts.moduleId, opts.propagation);
}
function createComponent(arg1, moduleId, propagation) {
	if (typeof arg1 === "function") return baseCreateComponent(arg1, moduleId, propagation);
	else return createComponentWithOptions(arg1);
}
// node_modules/@astrojs/runtime/dist/internal/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2?url
var plus_jakarta_sans_latin_wght_normal_default = "/_astro/plus-jakarta-sans-latin-wght-normal.eXO_dkmS.woff2";
// node_modules/@fontsource/lato/files/lato-latin-900-normal.woff2?url
var lato_latin_900_normal_default = "/_astro/lato-latin-900-normal.C3uaq3BA.woff2";
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-QA2JLIZJ.js
var CONSENT_KEY = "tds-consent";
var CONSENT_EVENT = "tds:consent-change";
var CONSENT_OPEN_EVENT = "tds:consent-open";
function openConsentSettings() {
	if (typeof window === "undefined") return;
	window[OPEN_PENDING] = true;
	try {
		window.dispatchEvent(new CustomEvent(CONSENT_OPEN_EVENT));
	} catch {}
}
var OPEN_PENDING = /* @__PURE__ */ Symbol.for("tds.consent.open-pending");
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-ACLT4QON.js
var translations = {
	de: {
		nav: {
			about: "Über mich",
			services: "Leistungen",
			tech: "Tech",
			portfolio: "Portfolio",
			process: "Prozess",
			blog: "Ratgeber",
			contact: "Kontakt",
			cta: "Unverbindlich anfragen",
			pricing: "Preise"
		},
		blog: {
			label: "Ratgeber",
			headline: "Ratgeber für",
			headlineAccent: "Betriebe",
			readMore: "Weiterlesen",
			allPosts: "Alle Artikel",
			posts: [
				{
					category: "Digitalisierung",
					title: "Digitalisierung fängt nicht beim Großprojekt an.",
					excerpt: "Sie fängt bei dem einen Ablauf an, der Sie jede Woche Stunden kostet, und den außer Ihnen niemand sieht.",
					date: "2026-08-04",
					slug: "digitalisierung-faengt-klein-an",
					imagePlaceholder: "Handgeschriebene Liste auf einem Klemmbrett neben einem Laptop, warmes Morgenlicht, Werkstatt im Hintergrund."
				},
				{
					category: "Webshop",
					title: "Lohnt sich ein Webshop für mein Ladengeschäft?",
					excerpt: "Nicht für jedes Sortiment. Vier Fragen, die die Antwort meist schon vorwegnehmen.",
					date: "2026-07-21",
					slug: "lohnt-sich-ein-webshop",
					imagePlaceholder: "Ladentheke von oben, Produkte, ein Notizblock und ein Smartphone mit offener Produktliste."
				},
				{
					category: "Werkzeuge",
					title: "Excel-Tabelle oder eigenes Werkzeug?",
					excerpt: "Eine Tabelle ist erstaunlich weit tragfähig. Es gibt aber drei Punkte, an denen sie zuverlässig kippt.",
					date: "2026-07-07",
					slug: "excel-oder-eigenes-werkzeug",
					imagePlaceholder: "Bildschirm mit einer weit gescrollten Tabelle, daneben ein Notizzettel mit Formelfragment."
				}
			]
		},
		contact: {
			label: "Kontakt",
			headline: "Kontakt",
			headlineAccent: "",
			sub: "Zwei Sätze dazu, wo es hakt, genügen. Antwort in der Regel innerhalb von 24 Stunden.",
			form: {
				name: "Name",
				namePlaceholder: "Hanna Schmidt",
				email: "E-Mail",
				emailPlaceholder: "hanna@manufaktur.de",
				company: "Unternehmen (optional)",
				companyPlaceholder: "Schmidt Manufaktur",
				message: "Nachricht",
				messagePlaceholder: "Wir pflegen unsere Preise noch in drei Listen gleichzeitig. Das kostet jede Woche einen halben Tag.",
				consent: "Ich willige in die Verarbeitung meiner Daten gemäß der",
				consentLink: "Datenschutzerklärung",
				consentSuffix: "ein.",
				submit: "Nachricht senden",
				submitting: "Wird gesendet …",
				successTitle: "Nachricht erhalten!",
				successMessage: "Danke für Ihre Nachricht. Ich melde mich in der Regel innerhalb von 24 Stunden.",
				errorMessage: "Etwas ist schiefgelaufen. Bitte versuchen Sie es noch einmal."
			},
			info: {
				emailLabel: "E-Mail",
				phoneLabel: "Handy",
				locationLabel: "Standort",
				socialLabel: "Social",
				email: "kontakt@tracht-digital.de",
				phone: "+49 178 822 4022",
				location: "Schwarzenbek · nähe Hamburg"
			}
		},
		footer: {
			slogan: "Websites, Software und Digitalisierung für Betriebe.",
			tagline: "Aus der Nähe von Hamburg.",
			nav: "Navigation",
			contactTitle: "Kontakt",
			copyright: "© 2026 Tracht Digital Solutions. Alle Rechte vorbehalten.",
			impressum: "Impressum",
			datenschutz: "Datenschutz",
			pricing: "Preise"
		},
		errors: {
			name: "Bitte geben Sie Ihren Namen an.",
			email: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
			message: "Mindestens 20 Zeichen, bitte.",
			consent: "Zustimmung erforderlich."
		},
		cookieNotice: {
			label: "Hinweis zu Cookies und Datenschutz",
			siteText: "Keine Tracking-Cookies: Nur technisch nötige Einstellungen wie das Farbschema bleiben lokal im Browser.",
			panelText: "Dieser Bereich verwendet ausschließlich ein technisch notwendiges Cookie für die sichere Anmeldung (Session-Cookie). Es findet kein Tracking statt.",
			privacy: "Mehr in der Datenschutzerklärung.",
			accept: "Verstanden",
			consentText: "Wir zeigen auf diesem Blog Werbung von Google AdSense. Dafür werden nur mit Ihrer Einwilligung Cookies und ähnliche Technologien zu Werbezwecken gesetzt. Ihre Wahl ist freiwillig und jederzeit änderbar.",
			consentAccept: "Akzeptieren",
			consentDecline: "Ablehnen"
		},
		consent: {
			label: "Datenschutz-Einstellungen",
			title: "Ihre Auswahl",
			intro: "Notwendige Speicherung ist immer aktiv, alles Weitere nur mit Zustimmung.",
			privacy: "Datenschutzerklärung",
			imprint: "Impressum",
			acceptAll: "Alle akzeptieren",
			necessaryOnly: "Nur notwendige",
			settings: "Einstellungen",
			save: "Auswahl speichern",
			close: "Schließen",
			manage: "Cookie-Einstellungen",
			alwaysOn: "Immer aktiv",
			categories: {
				necessary: {
					label: "Notwendig",
					description: "Speichert, was die Seite zum Betrieb braucht: Ihr Farbschema, Ihre Sprache, den Inhalt Ihres Warenkorbs und diese Auswahl selbst. Ohne diese Speicherung funktioniert die Seite nicht, deshalb ist sie nicht abwählbar (§ 25 Abs. 2 Nr. 2 TDDDG)."
				},
				functional: {
					label: "Komfort",
					description: "Merkt sich, was die Bedienung angenehmer macht, für den Betrieb aber nicht nötig ist: die zuletzt gewählte Ansicht, dass Sie die Startanimation schon gesehen haben, und im Journal, welche Themen Sie gelesen haben, um passende Artikel vorzuschlagen. Gespeichert nur in Ihrem Browser, höchstens 180 Tage."
				},
				analytics: {
					label: "Statistik",
					description: "Eigene Reichweitenmessung: welche Seiten gelesen werden, woher Besucher kommen, welche Schaltflächen sie nutzen und wo sie abbrechen. Dafür speichert Ihr Browser eine zufällige Kennung für 30 Tage. Ihre IP-Adresse wird nicht gespeichert, die Daten liegen auf unserem Server in Deutschland und gehen an niemanden weiter."
				},
				marketing: {
					label: "Werbung",
					description: "Erlaubt Werbeanzeigen und die dafür nötigen Cookies unserer Werbepartner. Ohne Ihre Einwilligung wird kein Werbeskript geladen."
				}
			},
			placeholder: {
				title: "Externer Inhalt",
				body: "Dieser Inhalt wird von {provider} geladen. Dabei werden Ihre IP-Adresse und Angaben zu Ihrem Gerät an {provider} übertragen.",
				load: "Inhalt laden",
				settings: "Dauerhaft entscheiden"
			}
		},
		season: {
			greeting: {
				christmas: "Frohe Weihnachten und erholsame Feiertage",
				newyear: "Einen guten Start ins neue Jahr",
				easter: "Frohe Ostern",
				halloween: "Happy Halloween"
			},
			note: {
				christmas: "Frohe Weihnachten! Ein kleiner Tipp: Tippen Sie auf der Seite „schnee“.",
				newyear: "Einen guten Start ins neue Jahr! Ein kleiner Tipp: Tippen Sie auf der Seite „prost“.",
				easter: "Frohe Ostern! Ein kleiner Tipp: Tippen Sie auf der Seite „hase“.",
				halloween: "Happy Halloween! Ein kleiner Tipp: Tippen Sie auf der Seite „buh“."
			},
			/** Beside the logo: "[Logo] wünscht Ihnen …". */
			wish: {
				christmas: "wünscht Ihnen frohe Weihnachten",
				newyear: "wünscht Ihnen einen guten Rutsch",
				easter: "wünscht Ihnen frohe Ostern",
				halloween: "wünscht Ihnen ein schaurig-schönes Halloween"
			},
			/** A hidden figure's accessible name (`mountSeasonFinds`); nothing visible. */
			find: "Versteckte Figur"
		},
		a11y: { skipToContent: "Zum Inhalt springen" },
		toast: { dismiss: "Schließen" }
	},
	en: {
		nav: {
			about: "About",
			services: "Services",
			tech: "Tech",
			portfolio: "Portfolio",
			process: "Process",
			blog: "Ratgeber",
			contact: "Contact",
			cta: "Get in touch",
			pricing: "Pricing"
		},
		blog: {
			label: "Guides",
			headline: "Guides for",
			headlineAccent: "businesses",
			readMore: "Read more",
			allPosts: "All articles",
			posts: [
				{
					category: "Digitalization",
					title: "Digitalization doesn't start with a big project.",
					excerpt: "It starts with the one routine that costs you hours every week, the one nobody but you can see.",
					date: "2026-08-04",
					slug: "digitalisierung-faengt-klein-an",
					imagePlaceholder: "A handwritten list on a clipboard beside a laptop, warm morning light, workshop in the background."
				},
				{
					category: "Online shop",
					title: "Is an online shop worth it for my local business?",
					excerpt: "Not for every range of products. Four questions that usually answer it for you.",
					date: "2026-07-21",
					slug: "lohnt-sich-ein-webshop",
					imagePlaceholder: "A shop counter from above, products, a notepad and a phone showing an open product list."
				},
				{
					category: "Tools",
					title: "Spreadsheet or a tool of your own?",
					excerpt: "A spreadsheet carries you surprisingly far. There are three points, though, where it reliably tips over.",
					date: "2026-07-07",
					slug: "excel-oder-eigenes-werkzeug",
					imagePlaceholder: "A screen showing a spreadsheet scrolled far down, next to a sticky note with a fragment of a formula."
				}
			]
		},
		contact: {
			label: "Contact",
			headline: "Contact",
			headlineAccent: "",
			sub: "Two sentences on where things are stuck are enough. Replies usually within 24 hours.",
			form: {
				name: "Name",
				namePlaceholder: "Alex Marlow",
				email: "Email",
				emailPlaceholder: "alex@marlow.studio",
				company: "Company (optional)",
				companyPlaceholder: "Marlow Studios",
				message: "Message",
				messagePlaceholder: "We still keep our prices in three separate lists. It costs us half a day every week.",
				consent: "I consent to the processing of my data in accordance with the",
				consentLink: "Privacy Policy",
				consentSuffix: ".",
				submit: "Send message",
				submitting: "Sending …",
				successTitle: "Message received!",
				successMessage: "Thank you for your message. I'll get back to you within 24 hours.",
				errorMessage: "Something went wrong. Please try again."
			},
			info: {
				emailLabel: "Email",
				phoneLabel: "Mobile",
				locationLabel: "Location",
				socialLabel: "Social",
				email: "contact@tracht-digital.de",
				phone: "+49 178 822 4022",
				location: "Schwarzenbek · near Hamburg"
			}
		},
		footer: {
			slogan: "Websites, software and digitalization for businesses.",
			tagline: "From near Hamburg.",
			nav: "Navigation",
			contactTitle: "Contact",
			copyright: "© 2026 Tracht Digital Solutions. All rights reserved.",
			impressum: "Legal Notice",
			datenschutz: "Privacy Policy",
			pricing: "Pricing"
		},
		errors: {
			name: "Please enter your name.",
			email: "Please enter a valid email address.",
			message: "At least 20 characters, please.",
			consent: "Consent required."
		},
		cookieNotice: {
			label: "Cookie and privacy notice",
			siteText: "No tracking cookies: only necessary preferences such as your colour scheme stay local in your browser.",
			panelText: "This area only uses one technically necessary cookie for secure sign-in (session cookie). No tracking takes place.",
			privacy: "More in the privacy policy.",
			accept: "Got it",
			consentText: "This blog shows advertising from Google AdSense. Cookies and similar technologies are set for advertising only with your consent. Your choice is free and can be changed at any time.",
			consentAccept: "Accept",
			consentDecline: "Decline"
		},
		consent: {
			label: "Privacy settings",
			title: "Your choice",
			intro: "Necessary storage is always on; anything else only with consent.",
			privacy: "Privacy policy",
			imprint: "Legal notice",
			acceptAll: "Accept all",
			necessaryOnly: "Necessary only",
			settings: "Settings",
			save: "Save choice",
			close: "Close",
			manage: "Cookie settings",
			alwaysOn: "Always on",
			categories: {
				necessary: {
					label: "Necessary",
					description: "Stores what the site needs to operate: your colour scheme, your language, the contents of your basket and this choice itself. The site does not work without it, which is why it cannot be switched off (sec. 25(2) no. 2 TDDDG)."
				},
				functional: {
					label: "Convenience",
					description: "Remembers what makes the site nicer to use but is not required to operate it: the view you last picked, that you have already seen the opening animation, and in the journal which topics you read, so it can suggest matching articles. Stored only in your browser, for at most 180 days."
				},
				analytics: {
					label: "Statistics",
					description: "Our own audience measurement: which pages get read, where visitors come from, which buttons they use and where they drop off. Your browser stores a random identifier for 30 days. Your IP address is not stored; the data stays on our server in Germany and is shared with no one."
				},
				marketing: {
					label: "Advertising",
					description: "Allows advertisements and the cookies our advertising partners need for them. Without your consent no advertising script is loaded."
				}
			},
			placeholder: {
				title: "External content",
				body: "This content is loaded from {provider}. Doing so transmits your IP address and details about your device to {provider}.",
				load: "Load content",
				settings: "Decide permanently"
			}
		},
		season: {
			greeting: {
				christmas: "Merry Christmas and happy holidays",
				newyear: "A happy start to the new year",
				easter: "Happy Easter",
				halloween: "Happy Halloween"
			},
			note: {
				christmas: "Merry Christmas! A small tip: type “snow” anywhere on the page.",
				newyear: "A happy new year! A small tip: type “cheers” anywhere on the page.",
				easter: "Happy Easter! A small tip: type “bunny” anywhere on the page.",
				halloween: "Happy Halloween! A small tip: type “boo” anywhere on the page."
			},
			/** Beside the logo: "[Logo] wishes you …". */
			wish: {
				christmas: "wishes you a merry Christmas",
				newyear: "wishes you a happy new year",
				easter: "wishes you a happy Easter",
				halloween: "wishes you a spooky Halloween"
			},
			find: "Hidden figure"
		},
		a11y: { skipToContent: "Skip to content" },
		toast: { dismiss: "Dismiss" }
	}
};
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-OQTQZJ4F.js
var DEFAULT_PRIVACY_URL = "https://tracht-digital.de/legal/datenschutz";
var attr = (value) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function consentBannerHostMarkup({ lang = "de", categories = [], askAgainFor = [], variant = "site", privacyUrl = DEFAULT_PRIVACY_URL, imprintUrl } = {}) {
	return `<div data-tds-consent-banner data-lang="${attr(lang)}" data-categories="${attr(categories.join(","))}"` + (askAgainFor.length > 0 ? ` data-ask-again="${attr(askAgainFor.join(","))}"` : "") + ` data-variant="${attr(variant)}" data-privacy="${attr(privacyUrl)}"` + (imprintUrl ? ` data-imprint="${attr(imprintUrl)}"` : "") + ` style="display: contents"></div>`;
}
// node_modules/@tracht-digital-labs/tds-shared/dist/consent/index.js
function ConsentLink({ lang = "de", className } = {}) {
	return /* @__PURE__ */ jsx("button", {
		type: "button",
		className: className ? `consent-link ${className}` : "consent-link",
		onClick: openConsentSettings,
		children: translations[lang].consent.manage
	});
}
// src/lib/cart.ts
/**
* The basket, in the visitor's own browser.
*
* ### What it stores, and what it deliberately does not
*
* Slugs and quantities. **No prices, no titles, no totals.** Every one of those
* comes back from `POST /shop/quote` on each render, which has three
* consequences worth having:
*
*  - A basket cannot carry a stale price. Leave a tab open over a price change
*    and the next quote is simply the new one — there is no old number stored
*    anywhere to disagree with the checkout.
*  - A product that goes out of print, gets unpublished, or loses its offer
*    fails the quote rather than sitting in the basket looking buyable.
*  - The number the customer sees and the number they are charged are computed
*    by the same server code, because the browser never computes one.
*
* ### Why there is no cart cookie and no cart table
*
* A basket in `localStorage` is storage the visitor asked for by putting
* something in it — technically necessary under § 25 Abs. 2 Nr. 2 TDDDG, so it
* needs no consent and appears in no banner. A server-side basket would need a
* session cookie, which would need a consent question for a feature nobody
* asked to be asked about. A guest checkout has no account to hang it on
* anyway.
*
* Everything here is SSR-safe: the module is imported by islands that render on
* the server first, and `localStorage` does not exist there.
*/
var CART_KEY = "tds-shop-cart";
/** Fired on every change, so a badge in the header and a page body agree. */
var CART_EVENT = "tds:cart-change";
/**
* Read the basket.
*
* Anything unparseable reads as empty rather than throwing. A corrupt key
* should cost someone their basket, not the ability to load the shop — and
* `localStorage` itself throws in a private window on some browsers.
*/
function readCart() {
	if (typeof window === "undefined") return [];
	let raw = null;
	try {
		raw = window.localStorage.getItem(CART_KEY);
	} catch {
		return [];
	}
	if (!raw) return [];
	try {
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return parsed.flatMap((entry) => {
			if (typeof entry !== "object" || entry === null) return [];
			const { slug, quantity } = entry;
			if (typeof slug !== "string" || slug === "") return [];
			return [{
				slug,
				quantity: clamp(typeof quantity === "number" ? quantity : 1)
			}];
		});
	} catch {
		return [];
	}
}
function clamp(n) {
	if (!Number.isFinite(n)) return 1;
	return Math.max(1, Math.min(99, Math.floor(n)));
}
function write(lines) {
	if (typeof window === "undefined") return lines;
	try {
		window.localStorage.setItem(CART_KEY, JSON.stringify(lines));
	} catch {}
	try {
		window.dispatchEvent(new CustomEvent(CART_EVENT, { detail: lines }));
	} catch {}
	return lines;
}
/** Set an exact quantity. Zero or less removes the line — that is what a stepper at 0 means. */
function setQuantity(slug, quantity) {
	if (quantity <= 0) return removeFromCart(slug);
	return write(readCart().map((l) => l.slug === slug ? {
		...l,
		quantity: clamp(quantity)
	} : l));
}
function removeFromCart(slug) {
	return write(readCart().filter((l) => l.slug !== slug));
}
/**
* Empty the basket.
*
* Called after a successful handoff to the payment provider — not on return,
* and not on the order page. By the time the customer is at the provider the
* order row exists with its own frozen copy of every line, so the basket has
* done its job; leaving it full would offer a second identical order to
* somebody who just placed one.
*/
function clearCart() {
	return write([]);
}
/**
* Subscribe to changes.
*
* Listens for both the in-page event and the browser's own `storage` event, so
* a basket changed in a second tab is reflected here. Returns an unsubscribe.
*/
function onCartChange(fn) {
	if (typeof window === "undefined") return () => {};
	const local = (e) => fn(e.detail ?? readCart());
	const cross = (e) => {
		if (e.key === null || e.key === "tds-shop-cart") fn(readCart());
	};
	window.addEventListener(CART_EVENT, local);
	window.addEventListener("storage", cross);
	return () => {
		window.removeEventListener(CART_EVENT, local);
		window.removeEventListener("storage", cross);
	};
}
/** `/warenkorb` / `/en/cart`. Reserved in robots.txt and the no-cache list already. */
var cartPath = (lang) => lang === "en" ? "/en/cart" : "/warenkorb";
// src/components/Footer.astro
createAstro("https://shop.tracht-digital.de");
var $$Footer = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Footer;
	const { lang } = Astro.props;
	const t = tx(lang);
	const links = siteLinks(lang);
	const legalLinks = Object.keys(LEGAL_KEYS).map((slug) => ({
		href: legalPath(slug, lang),
		label: LEGAL_TITLES[lang][slug]
	}));
	const groups = [{
		id: "footer-shop",
		head: t.footer.shop,
		items: [{
			href: homePath(lang),
			label: t.nav.catalogue
		}, {
			href: cartPath(lang),
			label: t.cart.title
		}]
	}, {
		id: "footer-company",
		head: t.footer.company,
		items: [
			{
				href: links.blog,
				label: "Ratgeber"
			},
			{
				href: links.tools,
				label: "Online-Tools"
			},
			{
				href: links.main,
				label: t.nav.main
			}
		]
	}];
	const year = (/* @__PURE__ */ new Date()).getFullYear();
	return renderTemplate`${maybeRenderHead($$result)}<footer class="shop-footer tds-tone-navy"><div class="tds-shell shop-footer__grid"><div><p class="brand-wordmark shop-footer__wordmark"><span class="brand-logo brand-logo--inverse" aria-hidden="true"></span><span><span class="shop-footer__accent">Shop</span><span class="sr-only"> von Tracht Digital Solutions</span></span></p><span class="tds-brandbar tds-brandbar--sm tds-brandbar--on-dark" aria-hidden="true"></span><p class="shop-footer__blurb">${t.footer.blurb}</p></div>${groups.map((group) => renderTemplate`<nav${addAttribute(group.id, "aria-labelledby")}><p class="shop-footer__head"${addAttribute(group.id, "id")}>${group.head}</p><ul class="shop-footer__list">${group.items.map((item) => renderTemplate`<li><a class="shop-footer__link"${addAttribute(item.href, "href")}>${item.label}</a></li>`)}</ul></nav>`)}<nav aria-labelledby="footer-legal"><p class="shop-footer__head" id="footer-legal">${t.footer.legal}</p><ul class="shop-footer__list">${legalLinks.map((link) => renderTemplate`<li><a class="shop-footer__link"${addAttribute(link.href, "href")}>${link.label}</a></li>`)}<li>${renderComponent($$result, "ConsentLink", ConsentLink, {
		"client:idle": true,
		"lang": lang,
		"className": "shop-footer__link",
		"client:component-hydration": "idle",
		"client:component-path": "@tracht-digital-labs/tds-shared/consent",
		"client:component-export": "ConsentLink"
	})}</li></ul></nav></div><div class="tds-shell shop-footer__base"><p>© ${year} Tracht Digital Solutions</p><p>${t.tagline}</p></div></footer>`;
}, "/src/components/Footer.astro", void 0);
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-I7RD7LFL.js
var API_BASE_META = "tds-api-base";
var STATE_KEY = /* @__PURE__ */ Symbol.for("@tracht-digital-labs/tds-shared:api-state");
var state = (() => {
	const host = globalThis;
	const existing = host[STATE_KEY];
	if (existing !== void 0) return existing;
	const fresh = {
		cached: null,
		runtimePromise: null,
		runtimeValue: null,
		onUnauthorized: null,
		headersProvider: null
	};
	host[STATE_KEY] = fresh;
	return fresh;
})();
var trimEnd$1 = (value) => value.replace(/\/+$/, "");
var RUNTIME_CONFIG_PATH = "/tds-runtime.json";
async function runtimeConfig() {
	if (state.runtimePromise !== null) return state.runtimePromise;
	if (typeof document === "undefined" || typeof fetch !== "function") {
		state.runtimePromise = Promise.resolve(null);
		return state.runtimePromise;
	}
	let declared = "";
	try {
		declared = document.querySelector(`meta[name="tds-api-base"]`)?.getAttribute("content") ?? "";
	} catch {}
	if (declared.trim() !== "") {
		state.runtimePromise = Promise.resolve(null);
		return state.runtimePromise;
	}
	state.runtimePromise = (async () => {
		try {
			const res = await fetch(RUNTIME_CONFIG_PATH, {
				credentials: "same-origin",
				headers: { Accept: "application/json" },
				signal: typeof AbortSignal?.timeout === "function" ? AbortSignal.timeout(3e3) : void 0
			});
			if (!res.ok) return null;
			if (!(res.headers.get("content-type") ?? "").includes("json")) return null;
			const parsed = await res.json();
			if (parsed === null || typeof parsed !== "object") return null;
			const config = parsed;
			if (typeof config.apiBase === "string" && config.apiBase !== "") state.cached = trimEnd$1(config.apiBase);
			state.runtimeValue = config;
			return config;
		} catch {
			return null;
		}
	})();
	return state.runtimePromise;
}
async function runtimeSetting(key, fallback) {
	const value = (await runtimeConfig())?.[key];
	return typeof value === "string" && value !== "" ? value : fallback;
}
async function runtimeAbsolute(key, fallback) {
	const value = await runtimeSetting(key, "");
	return trimEnd$1(/^https?:\/\//i.test(value) ? value : fallback);
}
function apiBase() {
	if (state.cached !== null) return state.cached;
	const env = typeof import.meta !== "undefined" ? Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"PUBLIC_DEMO_MODE": "false",
		"SITE": "https://shop.tracht-digital.de",
		"SSR": true
	}, {
		_: "/opt/hostedtoolcache/node/22.24.0/x64/bin/npm",
		PATH: "/home/runner/work/tds-shop-frontend/tds-shop-frontend/node_modules/.bin:/home/runner/work/tds-shop-frontend/node_modules/.bin:/home/runner/work/node_modules/.bin:/home/runner/node_modules/.bin:/home/node_modules/.bin:/node_modules/.bin:/opt/hostedtoolcache/node/22.24.0/x64/lib/node_modules/npm/node_modules/@npmcli/run-script/lib/node-gyp-bin:/opt/hostedtoolcache/node/22.24.0/x64/bin:/snap/bin:/home/runner/.local/bin:/opt/pipx_bin:/home/runner/.cargo/bin:/home/runner/.config/composer/vendor/bin:/usr/local/.ghcup/bin:/home/runner/.dotnet/tools:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/games:/usr/local/games:/snap/bin"
	})?.PUBLIC_API_BASE ?? "" : "";
	if (typeof document === "undefined") return trimEnd$1(env || "https://api.tracht-digital.de");
	let meta = "";
	try {
		meta = document.querySelector(`meta[name="tds-api-base"]`)?.getAttribute("content") ?? "";
	} catch {}
	state.cached = trimEnd$1(meta.trim() || env || "https://api.tracht-digital.de");
	return state.cached;
}
var ACCOUNT_HINT_KEY = "tds_pub_account";
var ACCOUNT_LABEL_KEY = "tds_pub_account_label";
var trimEnd = (value) => value.replace(/\/+$/, "");
async function accountEndpoints(fallbacks = {}) {
	const base = await runtimeSetting("apiBase", fallbacks.apiBase ?? "https://api.tracht-digital.de");
	const login = await runtimeSetting("loginUrl", fallbacks.loginUrl ?? "https://auth.tracht-digital.de");
	const write = await runtimeAbsolute("authBase", fallbacks.authApi ?? "https://api.tracht-digital.de/auth");
	return {
		read: `${trimEnd(base)}/auth`,
		write,
		login: trimEnd(login)
	};
}
var mePromise = null;
async function fetchAccount(endpoints) {
	if (mePromise === null) {
		mePromise = (async () => {
			try {
				const res = await fetch(`${endpoints.read}/me`, { credentials: "include" });
				if (!res.ok) return null;
				return await res.json();
			} catch {
				return null;
			}
		})();
		mePromise = mePromise.then((me) => {
			if (me === null) mePromise = null;
			else setAccountHint(me.label ?? me.name ?? me.email ?? "");
			return me;
		});
	}
	return mePromise;
}
function invalidateAccount() {
	mePromise = null;
}
async function tryRefreshAccount(endpoints) {
	try {
		if (!(await fetch(`${endpoints.write}/refresh`, {
			method: "POST",
			credentials: "include"
		})).ok) return false;
		return (await fetch(`${endpoints.write}/me`, { credentials: "include" })).ok;
	} catch {
		return false;
	}
}
async function logoutAccount(endpoints) {
	try {
		await fetch(`${endpoints.write}/logout`, {
			method: "DELETE",
			credentials: "include"
		});
	} catch {}
	invalidateAccount();
	clearAccountHint();
}
var SIGNED_IN_COOKIE = "tds_signed_in";
function mayHaveSession() {
	if (hasAccountHint()) return true;
	try {
		return typeof document !== "undefined" && new RegExp(`(?:^|;\\s*)${SIGNED_IN_COOKIE}=1`).test(document.cookie);
	} catch {
		return false;
	}
}
function storage() {
	try {
		return typeof localStorage !== "undefined" ? localStorage : null;
	} catch {
		return null;
	}
}
function hasAccountHint() {
	try {
		return storage()?.getItem(ACCOUNT_HINT_KEY) === "1";
	} catch {
		return false;
	}
}
function setAccountHint(label = "") {
	try {
		const store = storage();
		store?.setItem(ACCOUNT_HINT_KEY, "1");
		if (label !== "") store?.setItem(ACCOUNT_LABEL_KEY, label);
	} catch {}
}
function clearAccountHint() {
	try {
		const store = storage();
		store?.removeItem(ACCOUNT_HINT_KEY);
		store?.removeItem(ACCOUNT_LABEL_KEY);
	} catch {}
}
function accountHintLabel() {
	try {
		return storage()?.getItem("tds_pub_account_label") ?? "";
	} catch {
		return "";
	}
}
function here() {
	return typeof location !== "undefined" ? location.href : "";
}
function loginHref(login, next = here()) {
	return `${trimEnd(login)}?next=${encodeURIComponent(next)}`;
}
function passwordHref(login, next = here()) {
	return `${trimEnd(login)}/passwort?next=${encodeURIComponent(next)}`;
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-JQBEG2B3.js
var SEMANTIC_CHIP_VARIANTS = [
	"neutral",
	"success",
	"warning",
	"danger",
	"info"
];
var CATEGORICAL_CHIP_VARIANTS = [
	"cat-violet",
	"cat-teal",
	"cat-amber",
	"cat-rose",
	"cat-cyan"
];
var CHIP_VARIANTS = [...SEMANTIC_CHIP_VARIANTS, ...CATEGORICAL_CHIP_VARIANTS];
new Set(CHIP_VARIANTS);
var THEME_STORAGE_KEY = "tds-theme";
var THEME_ATTRIBUTE = "data-theme";
var THEME_CHANGE_EVENT = "tds:theme-change";
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-46TDSZHT.js
function initialsOf(name) {
	const words = name.trim().split(/\s+/).filter(Boolean);
	if (words.length === 0) return "?";
	const head = (value) => Array.from(value ?? "")[0] ?? "";
	return (head(words[0]) + (words.length > 1 ? head(words[words.length - 1]) : "")).toUpperCase() || "?";
}
function hash(value) {
	let h = 5381;
	for (let i = 0; i < value.length; i += 1) h = (h << 5) + h + value.charCodeAt(i) | 0;
	return Math.abs(h);
}
function Avatar({ name, src, seed, size = "md", decorative = false, className }) {
	const [failed, setFailed] = useState(false);
	const label = (name ?? "").trim();
	const classes = ["tds-avatar"];
	if (size === "sm") classes.push("tds-avatar--sm");
	else if (size === "lg") classes.push("tds-avatar--lg");
	if (className) classes.push(className);
	const showImage = Boolean(src) && !failed;
	const variant = CATEGORICAL_CHIP_VARIANTS[hash(String(seed ?? label ?? "")) % CATEGORICAL_CHIP_VARIANTS.length];
	const a11y = decorative ? { "aria-hidden": true } : {
		role: "img",
		"aria-label": label || "Profilbild"
	};
	if (showImage) return /* @__PURE__ */ jsx("img", {
		...a11y,
		alt: decorative ? "" : label,
		src: src ?? void 0,
		className: classes.join(" "),
		onError: () => setFailed(true),
		loading: "lazy",
		decoding: "async"
	});
	return /* @__PURE__ */ jsx("span", {
		...a11y,
		className: classes.join(" "),
		"data-avatar-variant": variant,
		children: /* @__PURE__ */ jsx("span", {
			"aria-hidden": "true",
			children: initialsOf(label)
		})
	});
}
var ICON = {
	user: /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" }), /* @__PURE__ */ jsx("circle", {
		cx: "12",
		cy: "7",
		r: "4"
	})] }),
	grid: /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsx("rect", {
			width: "7",
			height: "7",
			x: "3",
			y: "3",
			rx: "1"
		}),
		/* @__PURE__ */ jsx("rect", {
			width: "7",
			height: "7",
			x: "14",
			y: "3",
			rx: "1"
		}),
		/* @__PURE__ */ jsx("rect", {
			width: "7",
			height: "7",
			x: "14",
			y: "14",
			rx: "1"
		}),
		/* @__PURE__ */ jsx("rect", {
			width: "7",
			height: "7",
			x: "3",
			y: "14",
			rx: "1"
		})
	] }),
	shield: /* @__PURE__ */ jsx("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }),
	key: /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("path", { d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" }), /* @__PURE__ */ jsx("circle", {
		cx: "16.5",
		cy: "7.5",
		r: ".5",
		fill: "currentColor"
	})] }),
	logout: /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsx("path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }),
		/* @__PURE__ */ jsx("polyline", { points: "16 17 21 12 16 7" }),
		/* @__PURE__ */ jsx("line", {
			x1: "21",
			x2: "9",
			y1: "12",
			y2: "12"
		})
	] }),
	chevron: /* @__PURE__ */ jsx("path", { d: "m6 9 6 6 6-6" })
};
function Glyph({ children, size = 16 }) {
	return /* @__PURE__ */ jsx("svg", {
		"aria-hidden": "true",
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		children
	});
}
var STR = {
	de: {
		menuLabel: "Kontomenü",
		portal: "Kundenportal",
		management: "Verwaltung",
		password: "Passwort ändern",
		logout: "Abmelden",
		signIn: "Anmelden"
	},
	en: {
		menuLabel: "Account menu",
		portal: "Customer portal",
		management: "Administration",
		password: "Change password",
		logout: "Sign out",
		signIn: "Sign in"
	}
};
var DEFAULT_LINKS = [{
	key: "portal",
	href: "https://app.tracht-digital.de",
	icon: "grid"
}, {
	key: "management",
	href: "https://management.tracht-digital.de",
	icon: "shield",
	adminOnly: true
}];
function AccountMenu({ lang = "de", compact = false, loggedOut = "nothing", afterLogout = "reload", apiBase, authApi, loginUrl, links = DEFAULT_LINKS, className }) {
	const s = STR[lang] ?? STR.de;
	const [me, setMe] = useState(null);
	const [loading, setLoading] = useState(true);
	const [endpoints, setEndpoints] = useState(null);
	const [open, setOpen] = useState(false);
	const [seenBefore] = useState(() => hasAccountHint());
	const [cachedLabel] = useState(() => accountHintLabel());
	const rootRef = useRef(null);
	const triggerRef = useRef(null);
	const panelRef = useRef(null);
	useEffect(() => {
		let cancelled = false;
		(async () => {
			const resolved = await accountEndpoints({
				apiBase,
				authApi,
				loginUrl
			});
			if (cancelled) return;
			setEndpoints(resolved);
			if (!mayHaveSession()) {
				setMe(null);
				setLoading(false);
				return;
			}
			let principal = await fetchAccount(resolved);
			if (principal === null && seenBefore) {
				if (await tryRefreshAccount(resolved)) {
					invalidateAccount();
					principal = await fetchAccount(resolved);
				}
			}
			if (cancelled) return;
			if (principal === null) clearAccountHint();
			setMe(principal);
			setLoading(false);
		})();
		return () => {
			cancelled = true;
		};
	}, []);
	useEffect(() => {
		if (!open) return;
		const onPointerDown = (event) => {
			if (!rootRef.current?.contains(event.target)) setOpen(false);
		};
		document.addEventListener("mousedown", onPointerDown);
		return () => document.removeEventListener("mousedown", onPointerDown);
	}, [open]);
	useEffect(() => {
		if (!open) return;
		panelRef.current?.querySelector("[data-menu-item]")?.focus();
	}, [open]);
	const onRootKeyDown = useCallback((event) => {
		if (event.key === "Escape") {
			setOpen(false);
			triggerRef.current?.focus();
			return;
		}
		if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
		event.preventDefault();
		const items = Array.from(panelRef.current?.querySelectorAll("[data-menu-item]") ?? []);
		if (items.length === 0) return;
		items[(items.indexOf(document.activeElement) + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length]?.focus();
	}, []);
	const label = useMemo(() => me?.label ?? me?.name ?? me?.email ?? "", [me]);
	const login = endpoints?.login ?? loginUrl ?? "https://auth.tracht-digital.de";
	const signOut = useCallback(async () => {
		if (endpoints === null) return;
		await logoutAccount(endpoints);
		if (afterLogout === "reload") {
			location.reload();
			return;
		}
		setMe(null);
		setOpen(false);
	}, [endpoints, afterLogout]);
	const signInLink = /* @__PURE__ */ jsx("a", {
		className: `btn btn-ghost${className ? ` ${className}` : ""}`,
		href: loginHref(login),
		children: s.signIn
	});
	if (loading) {
		if (seenBefore) return /* @__PURE__ */ jsx("div", {
			className: `tds-dropdown${className ? ` ${className}` : ""}`,
			"aria-hidden": "true",
			children: /* @__PURE__ */ jsxs("button", {
				type: "button",
				className: "tds-dropdown__trigger",
				disabled: true,
				tabIndex: -1,
				children: [
					/* @__PURE__ */ jsx("span", { className: "tds-avatar tds-avatar--sm" }),
					!compact && cachedLabel !== "" && /* @__PURE__ */ jsx("span", {
						className: "min-w-0 hidden sm:block",
						children: /* @__PURE__ */ jsx("span", {
							className: "tds-dropdown__label text-sm font-medium",
							children: cachedLabel
						})
					}),
					/* @__PURE__ */ jsx("span", {
						style: { color: "var(--color-muted)" },
						children: /* @__PURE__ */ jsx(Glyph, {
							size: 14,
							children: ICON.chevron
						})
					})
				]
			})
		});
		return loggedOut === "login" ? signInLink : null;
	}
	if (me === null) return loggedOut === "login" ? signInLink : null;
	const rows = links.filter((link) => !link.adminOnly || me.isAdmin);
	return /* @__PURE__ */ jsxs("div", {
		className: `tds-dropdown${className ? ` ${className}` : ""}`,
		ref: rootRef,
		onKeyDown: onRootKeyDown,
		children: [/* @__PURE__ */ jsxs("button", {
			type: "button",
			ref: triggerRef,
			className: "tds-dropdown__trigger",
			"aria-haspopup": "menu",
			"aria-expanded": open,
			onClick: () => setOpen((v) => !v),
			children: [
				/* @__PURE__ */ jsx(Avatar, {
					name: label,
					src: me.hasAvatar ? me.avatarUrl : null,
					seed: me.userId,
					size: "sm",
					decorative: true
				}),
				!compact && /* @__PURE__ */ jsx("span", {
					className: "min-w-0 hidden sm:block",
					children: /* @__PURE__ */ jsx("span", {
						className: "tds-dropdown__label text-sm font-medium",
						children: label
					})
				}),
				/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					style: { color: "var(--color-muted)" },
					children: /* @__PURE__ */ jsx(Glyph, {
						size: 14,
						children: ICON.chevron
					})
				}),
				/* @__PURE__ */ jsxs("span", {
					className: "sr-only",
					children: [s.menuLabel, label ? `: ${label}` : ""]
				})
			]
		}), /* @__PURE__ */ jsxs("div", {
			ref: panelRef,
			className: "tds-dropdown__panel",
			role: "menu",
			"aria-label": s.menuLabel,
			hidden: !open,
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "tds-dropdown__head",
					children: [/* @__PURE__ */ jsx(Avatar, {
						name: label,
						src: me.hasAvatar ? me.avatarUrl : null,
						seed: me.userId,
						decorative: true
					}), /* @__PURE__ */ jsxs("span", {
						className: "min-w-0",
						children: [/* @__PURE__ */ jsx("span", {
							className: "tds-dropdown__label text-sm font-medium",
							children: label
						}), /* @__PURE__ */ jsx("span", {
							className: "tds-dropdown__label text-xs",
							style: { color: "var(--color-muted)" },
							children: me.email
						})]
					})]
				}),
				/* @__PURE__ */ jsx("hr", { className: "tds-dropdown__sep" }),
				rows.map((link) => /* @__PURE__ */ jsxs("a", {
					className: "tds-dropdown__item",
					role: "menuitem",
					"data-menu-item": true,
					href: link.href,
					children: [/* @__PURE__ */ jsx("span", {
						className: "tds-dropdown__icon",
						children: /* @__PURE__ */ jsx(Glyph, { children: ICON[link.icon ?? "user"] })
					}), link.label ?? s[link.key] ?? link.key]
				}, link.key)),
				/* @__PURE__ */ jsxs("a", {
					className: "tds-dropdown__item",
					role: "menuitem",
					"data-menu-item": true,
					href: passwordHref(login),
					children: [/* @__PURE__ */ jsx("span", {
						className: "tds-dropdown__icon",
						children: /* @__PURE__ */ jsx(Glyph, { children: ICON.key })
					}), s.password]
				}),
				/* @__PURE__ */ jsx("hr", { className: "tds-dropdown__sep" }),
				/* @__PURE__ */ jsxs("button", {
					type: "button",
					className: "tds-dropdown__item tds-dropdown__item--danger",
					role: "menuitem",
					"data-menu-item": true,
					onClick: () => void signOut(),
					children: [/* @__PURE__ */ jsx("span", {
						className: "tds-dropdown__icon",
						children: /* @__PURE__ */ jsx(Glyph, { children: ICON.logout })
					}), s.logout]
				})
			]
		})]
	});
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-CKIWAE4V.js
var PREFS_COOKIE = "tds_prefs";
var PREFS_CHANGE_EVENT = "tds:prefs-change";
var MAX_AGE = 31536e3;
var PREF_VALUES = {
	theme: [
		"light",
		"dark",
		"system"
	],
	locale: ["de", "en"],
	reader_zoom: [
		"0.9",
		"1",
		"1.1",
		"1.25",
		"1.4"
	],
	reader_sidenav: ["open", "collapsed"],
	reader_toc: ["open", "collapsed"]
};
function sanitizePrefs(raw) {
	if (typeof raw !== "object" || raw === null) return {};
	const out = {};
	for (const key of Object.keys(PREF_VALUES)) {
		const value = raw[key];
		const asString = typeof value === "number" ? String(value) : value;
		if (typeof asString === "string" && PREF_VALUES[key].includes(asString)) out[key] = asString;
	}
	return out;
}
function prefsCookieDomain(hostname) {
	const host = hostname.toLowerCase();
	return host === "tracht-digital.de" || host.endsWith(".tracht-digital.de") ? ".tracht-digital.de" : null;
}
function parsePrefsCookie(cookieString) {
	const match = cookieString.match(new RegExp(`(?:^|;\\s*)${PREFS_COOKIE}=([^;]*)`));
	if (!match) return {};
	try {
		return sanitizePrefs(JSON.parse(decodeURIComponent(match[1])));
	} catch {
		return {};
	}
}
function readPrefsCookie() {
	if (typeof document === "undefined") return {};
	try {
		return parsePrefsCookie(document.cookie);
	} catch {
		return {};
	}
}
function writePrefsCookie(partial, options = {}) {
	const next = { ...readPrefsCookie() };
	for (const [key, value] of Object.entries(partial)) if (value === void 0) delete next[key];
	else next[key] = value;
	const clean = sanitizePrefs(next);
	if (typeof document !== "undefined") try {
		const domain = prefsCookieDomain(location.hostname);
		document.cookie = `${PREFS_COOKIE}=${encodeURIComponent(JSON.stringify(clean))}; Path=/; Max-Age=${MAX_AGE}; SameSite=Lax` + (domain ? `; Domain=${domain}` : "") + (location.protocol === "https:" ? "; Secure" : "");
	} catch {}
	if (options.announce !== false && typeof window !== "undefined") try {
		window.dispatchEvent(new CustomEvent(PREFS_CHANGE_EVENT, { detail: clean }));
	} catch {}
	return clean;
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-UZIKSVJG.js
var DARK_QUERY = "(prefers-color-scheme: dark)";
var hasDocument = () => typeof document !== "undefined";
function systemTheme() {
	try {
		return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
	} catch {
		return "light";
	}
}
function resolveTheme(preference) {
	return preference === "system" ? systemTheme() : preference;
}
function currentTheme() {
	if (!hasDocument()) return "light";
	return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}
function applyThemePreference(preference, options = {}) {
	const theme = resolveTheme(preference);
	try {
		if (preference === "system") localStorage.removeItem(THEME_STORAGE_KEY);
		else localStorage.setItem(THEME_STORAGE_KEY, preference);
	} catch {}
	writePrefsCookie({ theme: preference }, { announce: options.announce });
	if (hasDocument()) document.documentElement.setAttribute(THEME_ATTRIBUTE, theme);
	if (options.announce !== false && typeof window !== "undefined") try {
		const detail = {
			preference,
			theme
		};
		window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT, { detail }));
	} catch {}
	return theme;
}
function onThemeChange(handler) {
	if (typeof window === "undefined") return () => {};
	const listener = (event) => {
		const detail = event.detail;
		if (detail) handler(detail);
	};
	window.addEventListener(THEME_CHANGE_EVENT, listener);
	return () => window.removeEventListener(THEME_CHANGE_EVENT, listener);
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-37JAZLHG.js
var ease = [
	.2,
	.8,
	.2,
	1
];
var cssEase = {
	out: `cubic-bezier(${ease.join(", ")})`,
	inOut: `cubic-bezier(${[
		.4,
		0,
		.2,
		1
	].join(", ")})`
};
var durations = {
	fast: 160,
	base: 200,
	slow: 320
};
var transitions = {
	fast: {
		duration: durations.fast / 1e3,
		ease
	},
	base: {
		duration: durations.base / 1e3,
		ease
	},
	slow: {
		duration: durations.slow / 1e3,
		ease
	}
};
durations.slow / 1e3;
transitions.base, transitions.fast;
transitions.base, transitions.fast;
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-DQ3T2NT7.js
var PINNED = [
	"transform",
	"translate",
	"rotate",
	"scale",
	"opacity"
];
function collectPins() {
	const pins = /* @__PURE__ */ new Map();
	for (const animation of document.getAnimations?.() ?? []) {
		const effect = animation.effect;
		const element = effect?.target;
		if (!element) continue;
		if ("transitionProperty" in animation) continue;
		const iterations = effect.getComputedTiming?.().iterations ?? 1e400;
		const timeBased = typeof DocumentTimeline === "undefined" || !animation.timeline || animation.timeline instanceof DocumentTimeline;
		const frames = Number.isFinite(iterations) && timeBased && animation.playState === "running" ? effect.getKeyframes?.() ?? [] : [];
		const last = frames[frames.length - 1];
		if (last && PINNED.some((key) => key in last)) {
			if (!pins.has(element)) pins.set(element, last);
		} else pins.set(element, "current");
	}
	return pins;
}
function syncCloneState(original, copy, pins, scrolled, twins) {
	twins.set(original, copy);
	if (original.scrollLeft || original.scrollTop) scrolled.push([
		copy,
		original.scrollLeft,
		original.scrollTop
	]);
	const pin = pins.get(original);
	if (pin && (copy instanceof HTMLElement || copy instanceof SVGElement)) {
		const style = copy.style;
		if (pin === "current") {
			const cs = getComputedStyle(original);
			for (const key of PINNED) style.setProperty(key, cs[key]);
		} else for (const key of PINNED) {
			const value = pin[key];
			if (value != null) style.setProperty(key, String(value));
		}
	}
	const a = original.children;
	const b = copy.children;
	for (let i = 0; i < a.length && i < b.length; i++) syncCloneState(a[i], b[i], pins, scrolled, twins);
}
function mirrorAttributes(twins) {
	if (typeof MutationObserver === "undefined") return () => {};
	const observer = new MutationObserver((records) => {
		for (const record of records) {
			const copy = twins.get(record.target);
			const name = record.attributeName;
			if (!copy || !name || name === "name") continue;
			const value = record.target.getAttribute(name);
			if (value === null) copy.removeAttribute(name);
			else copy.setAttribute(name, value);
		}
	});
	observer.observe(document.body, {
		attributes: true,
		subtree: true
	});
	return () => observer.disconnect();
}
function buildClone(target) {
	const page = document.createElement("div");
	page.className = "tds-theme-preview__page";
	page.setAttribute("data-theme", target);
	const pins = collectPins();
	const scrolled = [];
	const twins = /* @__PURE__ */ new Map();
	for (const node of Array.from(document.body.children)) {
		if (node instanceof HTMLElement && node.classList.contains("tds-theme-preview")) continue;
		if (node.tagName === "SCRIPT" || node.tagName === "LINK") continue;
		if (node instanceof HTMLElement && node.dataset.themePreview === "skip") continue;
		const copy = node.cloneNode(true);
		syncCloneState(node, copy, pins, scrolled, twins);
		page.appendChild(copy);
	}
	for (const stray of page.querySelectorAll("script, link, [name], [data-theme-preview=\"skip\"], .tds-hover-tip")) {
		if (stray.tagName === "SCRIPT" || stray.tagName === "LINK" || stray.classList.contains("tds-hover-tip") || stray.dataset?.themePreview === "skip") {
			stray.remove();
			continue;
		}
		stray.removeAttribute("name");
	}
	page.inert = true;
	const restoreScroll = () => {
		for (const [copy, left, top] of scrolled) copy.scrollTo?.({
			left,
			top,
			behavior: "instant"
		});
	};
	return {
		page,
		restoreScroll,
		twins
	};
}
function attachThemeToggle(button, { commit = (apply) => apply() } = {}) {
	let preview = null;
	let frame = 0;
	let removeTimer = 0;
	let point = {
		x: 0,
		y: 0
	};
	let stopMirror = () => {};
	const alignClone = () => {
		const page = preview?.firstElementChild;
		if (page) page.style.top = `${-window.scrollY}px`;
	};
	const paintPreview = () => {
		frame = 0;
		if (!preview) return;
		preview.style.setProperty("--tds-theme-preview-x", `${point.x}px`);
		preview.style.setProperty("--tds-theme-preview-y", `${point.y}px`);
	};
	const trackPointer = (event) => {
		point = {
			x: event.clientX,
			y: event.clientY
		};
		if (!preview || frame) return;
		frame = requestAnimationFrame(paintPreview);
	};
	const discardPreview = () => {
		if (removeTimer) {
			clearTimeout(removeTimer);
			removeTimer = 0;
		}
		if (frame) {
			cancelAnimationFrame(frame);
			frame = 0;
		}
		stopMirror();
		stopMirror = () => {};
		preview?.remove();
		preview = null;
	};
	const closePreview = () => {
		if (frame) {
			cancelAnimationFrame(frame);
			frame = 0;
		}
		if (!preview || removeTimer) return;
		preview.removeAttribute("data-visible");
		const fade = parseFloat(getComputedStyle(preview).transitionDuration) || .2;
		removeTimer = window.setTimeout(discardPreview, fade * 1e3 + 40);
	};
	const openPreview = (event) => {
		if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let el = preview;
		if (el) {
			if (removeTimer) {
				clearTimeout(removeTimer);
				removeTimer = 0;
			}
		} else {
			el = document.createElement("div");
			el.className = "tds-theme-preview";
			el.setAttribute("aria-hidden", "true");
			const clone = buildClone(currentTheme() === "dark" ? "light" : "dark");
			el.appendChild(clone.page);
			document.body.appendChild(el);
			clone.restoreScroll();
			stopMirror = mirrorAttributes(clone.twins);
			preview = el;
		}
		point = {
			x: event.clientX,
			y: event.clientY
		};
		paintPreview();
		alignClone();
		const target = el;
		requestAnimationFrame(() => {
			if (preview === target) target.setAttribute("data-visible", "true");
		});
	};
	const flip = () => {
		const next = currentTheme() === "dark" ? "light" : "dark";
		for (const icon of button.querySelectorAll("svg")) icon.classList.add("tds-theme-toggle__icon--turn");
		closePreview();
		const apply = () => commit(() => applyThemePreference(next));
		const startViewTransition = document.startViewTransition;
		const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (!startViewTransition || prefersReduced) {
			apply();
			return;
		}
		if (window.matchMedia("(pointer: coarse)").matches) {
			startViewTransition.call(document, apply).ready.then(() => {
				document.documentElement.animate([
					{ transform: "translateY(-100%)" },
					{
						transform: "translateY(1.5%)",
						offset: .78
					},
					{ transform: "translateY(0)" }
				], {
					duration: 560,
					easing: cssEase.out,
					pseudoElement: "::view-transition-new(root)"
				});
				document.documentElement.animate({ transform: ["translateY(0)", "translateY(10%)"] }, {
					duration: 560,
					easing: cssEase.inOut,
					pseudoElement: "::view-transition-old(root)"
				});
			});
			return;
		}
		const rect = button.getBoundingClientRect();
		const x = rect.left + rect.width / 2;
		const y = rect.top + rect.height / 2;
		const endRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
		startViewTransition.call(document, apply).ready.then(() => {
			document.documentElement.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`] }, {
				duration: 480,
				easing: cssEase.inOut,
				pseudoElement: "::view-transition-new(root)"
			});
		});
	};
	const onScroll = () => {
		if (preview) alignClone();
	};
	button.addEventListener("click", flip);
	button.addEventListener("pointerenter", openPreview);
	button.addEventListener("pointermove", trackPointer);
	button.addEventListener("pointerleave", closePreview);
	button.addEventListener("pointercancel", closePreview);
	button.addEventListener("blur", closePreview);
	window.addEventListener("scroll", onScroll, { passive: true });
	return () => {
		window.removeEventListener("scroll", onScroll);
		button.removeEventListener("click", flip);
		button.removeEventListener("pointerenter", openPreview);
		button.removeEventListener("pointermove", trackPointer);
		button.removeEventListener("pointerleave", closePreview);
		button.removeEventListener("pointercancel", closePreview);
		button.removeEventListener("blur", closePreview);
		discardPreview();
	};
}
var MOON_PATH = "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z";
var SUN_RAYS = [
	[
		12,
		2,
		12,
		5
	],
	[
		12,
		19,
		12,
		22
	],
	[
		2,
		12,
		5,
		12
	],
	[
		19,
		12,
		22,
		12
	],
	[
		4.93,
		4.93,
		6.99,
		6.99
	],
	[
		17.01,
		17.01,
		19.07,
		19.07
	],
	[
		4.93,
		19.07,
		6.99,
		17.01
	],
	[
		17.01,
		6.99,
		19.07,
		4.93
	]
];
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-2UNEGEQK.js
function ThemeToggle({ labelToDark = "Auf Dunkel umschalten", labelToLight = "Auf Hell umschalten" } = {}) {
	const [theme, setTheme] = useState("light");
	const [mounted, setMounted] = useState(false);
	const [flipped, setFlipped] = useState(false);
	const buttonRef = useRef(null);
	useEffect(() => {
		const current = document.documentElement.getAttribute(THEME_ATTRIBUTE);
		setTheme(current === "dark" ? "dark" : "light");
		setMounted(true);
		return onThemeChange((detail) => setTheme(detail.theme));
	}, []);
	useEffect(() => {
		const button = buttonRef.current;
		if (!button) return;
		return attachThemeToggle(button, { commit: (apply) => flushSync(() => {
			setFlipped(true);
			apply();
		}) });
	}, []);
	const dark = mounted && theme === "dark";
	const label = dark ? labelToLight : labelToDark;
	const turn = flipped ? " tds-theme-toggle__icon--turn" : "";
	return /* @__PURE__ */ jsxs("button", {
		ref: buttonRef,
		type: "button",
		"aria-label": label,
		title: label,
		className: "tds-theme-toggle inline-flex items-center justify-center w-9 h-9 rounded-full text-[var(--color-muted)] hover:text-[var(--color-primary)] hover:bg-black/5 active:bg-black/10 transition-colors cursor-pointer",
		children: [/* @__PURE__ */ jsx("svg", {
			"aria-hidden": "true",
			width: "18",
			height: "18",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.75",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			className: `${dark ? "hidden" : "block"}${turn}`,
			children: /* @__PURE__ */ jsx("path", { d: MOON_PATH })
		}), /* @__PURE__ */ jsxs("svg", {
			"aria-hidden": "true",
			width: "18",
			height: "18",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.75",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			className: `${dark ? "block" : "hidden"}${turn}`,
			children: [/* @__PURE__ */ jsx("circle", {
				cx: "12",
				cy: "12",
				r: "4"
			}), SUN_RAYS.map(([x1, y1, x2, y2]) => /* @__PURE__ */ jsx("line", {
				x1,
				y1,
				x2,
				y2
			}, `${x1}-${y1}`))]
		})]
	});
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-J7OBMTKV.js
var BOUNCE_KEYFRAMES = [
	{ translate: "0px 0px" },
	{
		translate: "-7px 0px",
		offset: .16
	},
	{
		translate: "6px 0px",
		offset: .36
	},
	{
		translate: "-4px 0px",
		offset: .56
	},
	{
		translate: "2px 0px",
		offset: .76
	},
	{ translate: "0px 0px" }
];
var BOUNCE_OPTIONS = {
	duration: 420,
	easing: "ease-out",
	composite: "add"
};
// src/components/PriceMode.astro
createAstro("https://shop.tracht-digital.de");
var $$PriceMode = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PriceMode;
	const { lang } = Astro.props;
	const ui = lang === "en" ? {
		net: "Net",
		gross: "Gross"
	} : {
		net: "Netto",
		gross: "Brutto"
	};
	return renderTemplate`${maybeRenderHead($$result)}<span class="shop-price-switch" data-price-mode-switch><span class="shop-price-switch__side" data-price-set="gross" aria-hidden="true">${ui.gross}</span><label class="shop-price-switch__button"><input type="checkbox" class="shop-price-switch__input" role="switch" data-price-switch><span class="shop-price-switch__track" aria-hidden="true"><span class="shop-price-switch__thumb"></span></span><span class="shop-price-switch__side">${ui.net}</span></label></span>${renderScript($$result, "/src/components/PriceMode.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/PriceMode.astro", void 0);
// src/components/Header.astro
createAstro("https://shop.tracht-digital.de");
var $$Header = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Header;
	const { lang, altUrl = null } = Astro.props;
	const t = tx(lang);
	const path = Astro.url.pathname;
	const trimSlash = (v) => v.length > 1 && v.endsWith("/") ? v.slice(0, -1) : v;
	const isHome = trimSlash(path) === trimSlash(homePath(lang));
	const langHrefs = ["de", "en"].map((code) => ({
		code,
		href: code === lang ? path : altUrl ?? homePath(code)
	}));
	const nav = propertyNav("shop", lang, homePath(lang));
	const contact = propertyContact(lang);
	const cta = translations[lang].nav.cta;
	return renderTemplate`${maybeRenderHead($$result)}<header class="brand-header tds-app-header" id="site-header"><div class="tds-shell tds-sitebar"><div class="tds-sitebar__island"><a class="tds-sitebar__brand brand-wordmark"${addAttribute(homePath(lang), "href")}${addAttribute(`${site.fullName}: ${t.nav.catalogue}`, "aria-label")}><span class="brand-logo" aria-hidden="true"></span><span class="accent-italic">Shop</span></a><span class="tds-sitebar__divider" aria-hidden="true"></span><nav class="tds-sitebar__nav"${addAttribute(t.nav.label, "aria-label")}>${nav.map((item) => renderTemplate`<a class="tds-sitebar__link"${addAttribute(item.href, "href")}${addAttribute(item.current ? isHome ? "page" : "true" : void 0, "aria-current")}>${item.label}</a>`)}</nav></div><div class="tds-sitebar__island"><div class="tds-sitebar__desktop">${renderComponent($$result, "PriceMode", $$PriceMode, { "lang": lang })}<div class="tds-lang-toggle" role="group" aria-label="Sprache / Language">${langHrefs.map((l) => renderTemplate`<a${addAttribute(l.href, "href")}${addAttribute(l.code, "hreflang")}${addAttribute(l.code, "lang")}${addAttribute(l.code, "data-locale-link")}${addAttribute(l.code === lang ? "on" : "", "class")}${addAttribute(l.code === lang ? "true" : void 0, "aria-current")}>${l.code.toUpperCase()}</a>`)}</div>${renderComponent($$result, "ThemeToggle", ThemeToggle, {
		"client:idle": true,
		"labelToDark": t.theme.toDark,
		"labelToLight": t.theme.toLight,
		"client:component-hydration": "idle",
		"client:component-path": "@tracht-digital-labs/tds-shared/islands/theme-toggle",
		"client:component-export": "ThemeToggle"
	})}<div class="tds-sitebar__wide"><a${addAttribute(contact, "href")} class="btn btn-primary">${cta}</a></div></div><div class="tds-sitebar__actions">${renderComponent($$result, "AccountMenu", AccountMenu, {
		"client:idle": true,
		"lang": lang,
		"client:component-hydration": "idle",
		"client:component-path": "@tracht-digital-labs/tds-shared/islands/account-menu",
		"client:component-export": "AccountMenu"
	})}</div></div></div></header>${renderScript($$result, "/src/components/Header.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/Header.astro", void 0);
// node_modules/@tracht-digital-labs/tds-shared/dist/astro/index.js
var pageTransitionOptIn = "@view-transition{navigation:auto;types:page}@media (prefers-reduced-motion:reduce){@view-transition{navigation:none}}";
var themeBootstrapScript = `(function () {
  /* The cross-site preference cookie (tds-shared/prefs), parsed once and
     published as window.__tdsPrefs for the other pre-paint scripts of a site
     (reader zoom, sidebar state) \u2014 so none of them re-implements the parse. */
  var prefs = {};
  try {
    var m = document.cookie.match(/(?:^|;\\s*)${PREFS_COOKIE}=([^;]*)/);
    if (m) prefs = JSON.parse(decodeURIComponent(m[1])) || {};
  } catch (e) { prefs = {}; }
  window.__tdsPrefs = prefs;
  function apply(root) {
    try {
      var saved = localStorage.getItem("${THEME_STORAGE_KEY}");
      if (saved === "light" || saved === "dark") {
        root.setAttribute("${THEME_ATTRIBUTE}", saved);
        return;
      }
    } catch (e) { /* storage disabled \u2014 fall through to the cookie / OS */ }
    if (prefs.theme === "light" || prefs.theme === "dark") {
      root.setAttribute("${THEME_ATTRIBUTE}", prefs.theme);
      return;
    }
    var dark = window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.setAttribute("${THEME_ATTRIBUTE}", dark ? "dark" : "light");
  }
  apply(document.documentElement);
  document.addEventListener("astro:before-swap", function (event) {
    apply(event.newDocument.documentElement);
  });
})();`;
var pageDirectionScript = `(function () {
  window.addEventListener("pagereveal", function (e) {
    try {
      if (!e.viewTransition || !window.navigation || !navigation.activation) return;
      var a = navigation.activation;
      var back = a.navigationType === "traverse" && a.from && a.entry && a.entry.index < a.from.index;
      /* A tab or the language switch said which way (tds-shared/app
         setNavDirection); one hop, at most 4 s old. */
      try {
        var hint = JSON.parse(sessionStorage.getItem("tds-nav-dir") || "null");
        sessionStorage.removeItem("tds-nav-dir");
        if (hint && Date.now() - hint.t < 4000 && a.navigationType !== "traverse") back = hint.d === "back";
      } catch (err) {}
      e.viewTransition.types.add(back ? "back" : "forward");
    } catch (err) { /* older engine \u2014 the fade applies */ }
  });
})();`;
function speculationRules(excludePrefixes = []) {
	const never = [
		"/tds/",
		"/install",
		"/api/",
		...excludePrefixes
	];
	return JSON.stringify({ prerender: [{
		where: { and: [
			{ href_matches: "/*" },
			...never.map((p) => ({ not: { href_matches: `${p.replace(/\/$/, "")}*` } })),
			{ not: { selector_matches: "[rel~=nofollow], [target=_blank], [download], [data-no-prerender]" } }
		] },
		eagerness: "moderate"
	}] });
}
var errorBounceScript = `(function () {
  if (window.__tdsBounce) return;
  var KF = ${JSON.stringify(BOUNCE_KEYFRAMES)};
  var OPT = ${JSON.stringify(BOUNCE_OPTIONS)};
  var ERR = '[role="alert"], .form-alert, .tds-toast--error, .tds-alert--danger, [data-error]';
  function still() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  function bounce(el) {
    if (!el || !el.animate || still()) return;
    if (el.closest && el.closest("[inert], .tds-theme-preview")) return;
    var running = el.getAnimations ? el.getAnimations() : [];
    for (var i = 0; i < running.length; i++) if (running[i].id === "tds-bounce") running[i].cancel();
    try { el.animate(KF, OPT).id = "tds-bounce"; } catch (e) { /* no Web Animations */ }
  }
  window.__tdsBounce = bounce;

  var last = null, lastAt = 0;
  function remember(el) { if (el) { last = el; lastAt = Date.now(); } }
  function blame() {
    if (last && last.isConnected && Date.now() - lastAt < 4000) bounce(last);
    last = null;
  }
  document.addEventListener("submit", function (e) { remember(e.submitter); }, true);
  document.addEventListener("click", function (e) {
    var t = e.target;
    remember(t && t.closest ? t.closest('button, [role="button"], input[type="submit"], input[type="button"]') : null);
  }, true);
  document.addEventListener("invalid", function (e) { bounce(e.target); blame(); }, true);

  var live = document.readyState !== "loading";
  if (!live) document.addEventListener("DOMContentLoaded", function () { live = true; });
  document.addEventListener("astro:before-swap", function () { live = false; });
  document.addEventListener("astro:after-swap", function () {
    requestAnimationFrame(function () { live = true; });
  });

  function errorIn(node) {
    if (node.nodeType !== 1) return null;
    if (node.matches(ERR)) return node;
    return node.firstElementChild ? node.querySelector(ERR) : null;
  }
  new MutationObserver(function (records) {
    if (!live) return;
    var hits = [];
    function add(el) {
      if (!el || el.getAttribute("data-bounce") === "off" || hits.indexOf(el) >= 0) return;
      if (!(el.textContent || "").trim() && !el.matches("[aria-invalid]")) return;
      hits.push(el);
    }
    for (var i = 0; i < records.length; i++) {
      var r = records[i];
      if (r.type === "attributes") {
        if (r.target.getAttribute("aria-invalid") === "true" && r.oldValue !== "true") add(r.target);
        continue;
      }
      var found = false;
      for (var j = 0; j < r.addedNodes.length; j++) {
        var n = r.addedNodes[j];
        var err = errorIn(n);
        if (err) { add(err); found = true; }
        if (n.nodeType === 1 && n.matches('[aria-invalid="true"]')) { add(n); found = true; }
      }
      if (!found) {
        var host = r.target.nodeType === 1 ? r.target : r.target.parentElement;
        var owner = host && host.closest ? host.closest(ERR) : null;
        if (owner && (r.type === "characterData" || r.addedNodes.length)) add(owner);
      }
    }
    if (!hits.length) return;
    for (var k = 0; k < hits.length; k++) {
      var nested = false;
      for (var m = 0; m < hits.length; m++) if (m !== k && hits[m].contains(hits[k])) nested = true;
      if (!nested) bounce(hits[k]);
    }
    blame();
  }).observe(document.documentElement, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["aria-invalid"],
    attributeOldValue: true,
  });
})();`;
var offscreenAnimationScript = `(function () {
  if (window.__tdsOffscreen || !window.IntersectionObserver || !document.getAnimations) return;
  window.__tdsOffscreen = true;
  var ATTR = "data-tds-offscreen";
  var watched = new WeakSet();
  var ours = new WeakSet();
  function endless(a) {
    var t = a.effect && a.effect.getComputedTiming ? a.effect.getComputedTiming() : null;
    return !!t && t.iterations === Infinity;
  }
  function isCss(a) { return typeof a.animationName === "string"; }
  var io = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      var el = entries[i].target, off = !entries[i].isIntersecting;
      if (off) el.setAttribute(ATTR, ""); else el.removeAttribute(ATTR);
      var list = el.getAnimations ? el.getAnimations() : [];
      for (var j = 0; j < list.length; j++) {
        var a = list[j];
        if (isCss(a) || !endless(a)) continue;
        if (off && a.playState === "running") { a.pause(); ours.add(a); }
        else if (!off && ours.has(a)) { ours.delete(a); a.play(); }
      }
    }
  }, { rootMargin: "128px" });
  function watch(el) {
    if (!el || el.nodeType !== 1 || watched.has(el)) return;
    watched.add(el);
    io.observe(el);
  }
  function scan() {
    var all = document.getAnimations();
    for (var i = 0; i < all.length; i++) {
      var a = all[i];
      var el = a.effect && a.effect.target;
      if (!el || !endless(a)) continue;
      watch(el);
      if (!isCss(a) && a.playState === "running" && el.hasAttribute(ATTR)) { a.pause(); ours.add(a); }
    }
  }
  document.addEventListener("animationstart", function (e) {
    var el = e.target;
    if (!el || !el.getAnimations) return;
    var list = el.getAnimations();
    for (var i = 0; i < list.length; i++) if (endless(list[i])) { watch(el); return; }
  }, true);
  var timer = 0;
  function later(ms) {
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (window.requestIdleCallback) requestIdleCallback(scan, { timeout: 1000 }); else scan();
    }, ms);
  }
  new MutationObserver(function () { later(400); }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === "complete") later(0); else window.addEventListener("load", function () { later(0); setTimeout(scan, 3000); });
  document.addEventListener("astro:page-load", function () { later(200); });
})();`;
var hoverTipScript = `(function () {
  if (window.__tdsHoverTip || !window.matchMedia) return;
  window.__tdsHoverTip = true;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  var DELAY = 700, WARM = 400, GAP = 8, OFFSET = 16;
  var SEL = "button, [role=button], [role=tab], summary, input[type=submit], input[type=button], input[type=reset], [data-tip], .btn, a[class*=btn], a[class*=button], a[class*=cta], a[class*=action], a[aria-label]";
  var tip = null, current = null, timer = 0, warmUntil = 0, px = 0, py = 0;
  function de() { return (document.documentElement.lang || "de").toLowerCase().indexOf("en") !== 0; }
  function norm(s) { return (s || "").toLowerCase().split(/[^a-z0-9\xE4\xF6\xFC\xDF]+/).join(" ").trim(); }
  function linkHint(a) {
    var href = a.getAttribute("href") || "";
    if (!href || href.charAt(0) === "#") return "";
    if (href.indexOf("mailto:") === 0) return (de() ? "E-Mail an " : "Email ") + decodeURIComponent(href.slice(7).split("?")[0]);
    if (href.indexOf("tel:") === 0) return (de() ? "Anrufen: " : "Call ") + decodeURIComponent(href.slice(4));
    if (a.hasAttribute("download")) return de() ? "Datei herunterladen" : "Download the file";
    var url;
    try { url = new URL(href, location.href); } catch (e) { return ""; }
    var tab = a.getAttribute("target") === "_blank";
    if (url.host && url.host !== location.host) {
      return (de() ? "\xD6ffnet " : "Opens ") + url.host.replace(/^www[.]/, "") + (tab ? (de() ? " in einem neuen Tab" : " in a new tab") : "");
    }
    return tab ? (de() ? "\xD6ffnet in einem neuen Tab" : "Opens in a new tab") : "";
  }
  function textFor(el) {
    var own = el.getAttribute("data-tip");
    if (own !== null) return own.trim();
    var visible = norm(el.textContent);
    var title = el.getAttribute("title");
    if (title) {
      if (!el.getAttribute("aria-label") && !visible) el.setAttribute("aria-label", title);
      el.setAttribute("data-tip", norm(title) === visible ? "" : title);
      el.removeAttribute("title");
      return norm(title) === visible ? "" : title.trim();
    }
    var label = el.getAttribute("aria-label");
    if (label && norm(label) !== visible) return label.trim();
    if (el.tagName === "A") return linkHint(el);
    if (el.tagName === "SUMMARY" && el.parentElement && el.parentElement.tagName === "DETAILS") {
      if (el.parentElement.open) return de() ? "Zuklappen" : "Collapse";
      return de() ? "Aufklappen" : "Expand";
    }
    return "";
  }
  function ensure() {
    if (tip && tip.isConnected) return tip;
    tip = document.createElement("div");
    tip.className = "tds-hover-tip";
    tip.setAttribute("aria-hidden", "true");
    if (tip.showPopover) tip.setAttribute("popover", "manual");
    document.body.appendChild(tip);
    return tip;
  }
  function place() {
    var w = tip.offsetWidth, h = tip.offsetHeight;
    var vw = document.documentElement.clientWidth || window.innerWidth, vh = window.innerHeight;
    var left = px + OFFSET + w + GAP > vw ? px - OFFSET - w : px + OFFSET;
    var top = py + OFFSET + h + GAP > vh ? py - OFFSET - h : py + OFFSET;
    tip.style.left = Math.round(Math.max(GAP, left)) + "px";
    tip.style.top = Math.round(Math.max(GAP, top)) + "px";
    tip.setAttribute("data-side", top < py ? "top" : "bottom");
  }
  function show(el, text) {
    ensure();
    tip.textContent = text;
    if (tip.showPopover) {
      try { if (tip.matches(":popover-open")) tip.hidePopover(); tip.showPopover(); } catch (e) {}
    }
    tip.setAttribute("data-open", "");
    place();
  }
  function hide() {
    clearTimeout(timer);
    if (tip && tip.hasAttribute("data-open")) {
      warmUntil = Date.now() + WARM;
      tip.removeAttribute("data-open");
      if (tip.hidePopover) { try { tip.hidePopover(); } catch (e) {} }
    }
    current = null;
  }
  function dismiss() {
    if (!current && !(tip && tip.hasAttribute("data-open"))) return;
    hide();
    warmUntil = 0;
  }
  document.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse") return;
    px = e.clientX;
    py = e.clientY;
    if (tip && tip.hasAttribute("data-open")) place();
  }, { capture: true, passive: true });
  document.addEventListener("pointerover", function (e) {
    if (e.pointerType !== "mouse" || !fine.matches) return;
    px = e.clientX;
    py = e.clientY;
    var t = e.target;
    var el = t && t.closest ? t.closest(SEL) : null;
    if (el && el === current) return;
    hide();
    if (!el || el.closest("[data-no-tip]") || el.hasAttribute("disabled")) return;
    var text = textFor(el);
    if (!text) return;
    current = el;
    timer = setTimeout(function () {
      if (current === el && el.isConnected) show(el, text);
    }, Date.now() < warmUntil ? 0 : DELAY);
  }, true);
  document.addEventListener("pointerout", function (e) {
    if (!current) return;
    var to = e.relatedTarget;
    if (!to || !current.contains(to)) hide();
  }, true);
  ["pointerdown", "keydown", "wheel", "scroll"].forEach(function (type) {
    window.addEventListener(type, dismiss, { capture: true, passive: true });
  });
  document.addEventListener("astro:before-swap", dismiss);
})();`;
var SPLASH_SESSION_KEY = "tds-splash";
var SPLASH_MIN_MS = 1400;
var SPLASH_MAX_MS = 2400;
var EASE_OUT = "cubic-bezier(.16,1,.3,1)";
var EASE_CURTAIN = "cubic-bezier(.7,0,.2,1)";
var TILES = [
	[173, 151],
	[251, 233],
	[331, 307]
];
var SPOTS = [
	"31% 23%",
	"72% 61%",
	"13% 83%"
];
var SPLASH_SEASONS = {
	christmas: {
		dots: [
			["#fff", 2.2],
			["rgba(255,255,255,.85)", 3.4],
			["rgba(255,255,255,.7)", 4.6]
		],
		dir: [.1, 1],
		ms: 6e3
	},
	newyear: {
		dots: [
			["#e9b455", 2.6],
			["#ff7a9c", 3.2],
			["#fff3c4", 2]
		],
		dir: [0, -1],
		ms: 4600,
		trail: "#c99a3c"
	},
	easter: {
		dots: [
			["#f9c6d3", 3.6],
			["#cfe8b0", 4.2],
			["#fde7a0", 3.4]
		],
		dir: [.35, 1],
		ms: 7600,
		trail: "#5f8f45"
	},
	halloween: {
		dots: [
			["#ff9a3c", 2.6],
			["#b07cd8", 3.2],
			["#ffc06b", 2]
		],
		dir: [-.1, -1],
		ms: 5200,
		trail: "#d9661f"
	}
};
var layers = (season) => season.dots.map(([colour, r], i) => `radial-gradient(circle at ${SPOTS[i]},${colour} 0 ${r}px,transparent ${r + .6}px)`).join(",");
var drift = (season) => TILES.map(([w, h]) => `${Math.round(season.dir[0] * w)}px ${Math.round(season.dir[1] * h)}px`).join(",");
var SEASON_CSS = [
	"#tds-splash>u::before{content:\"\";position:absolute;inset:0;pointer-events:none;display:none;",
	`background-size:${TILES.map(([w, h]) => `${w}px ${h}px`).join(",")}}`,
	"html[data-season] #tds-splash>u::before{display:block}",
	...Object.entries(SPLASH_SEASONS).flatMap(([name, season]) => [
		`html[data-season=${name}] #tds-splash>u::before{background-image:${layers(season)};`,
		`animation:tds-splash-${name} ${season.ms}ms linear infinite}`,
		`@keyframes tds-splash-${name}{from{background-position:0 0,0 0,0 0}to{background-position:${drift(season)}}}`,
		...season.trail ? [`html[data-season=${name}] #tds-splash>s{background:${season.trail}}`] : []
	])
];
var CSS = [
	"#tds-splash{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;color:#fff}",
	"#tds-splash.is-out{pointer-events:none}",
	"#tds-splash>s,#tds-splash>u{position:absolute;inset:0;clip-path:inset(0 0 0 0);",
	`transition:clip-path 620ms ${EASE_CURTAIN}}`,
	"#tds-splash>s{background:#a4153f}",
	"#tds-splash>u{background:var(--color-surface-navy,#050f68)}",
	"#tds-splash.is-out>u{clip-path:inset(0 0 100% 0);transition-delay:80ms}",
	"#tds-splash.is-out>s{clip-path:inset(0 0 100% 0);transition-delay:150ms}",
	"#tds-splash>span{position:relative;display:grid;justify-items:center;gap:.6em;padding-inline:1.5rem;",
	"text-align:center;font-size:clamp(1.5rem,1rem + 1.5vw,2.5rem);",
	"transition:transform 300ms cubic-bezier(.4,0,1,1),opacity 300ms linear}",
	"#tds-splash.is-out>span{transform:translateY(-.5em);opacity:0}",
	"#tds-splash b{font:700 1em/1.15 var(--font-display,\"Lato\",\"Helvetica Neue\",Arial,sans-serif);letter-spacing:-.015em}",
	"#tds-splash b>span{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em}",
	`#tds-splash b>span>span{display:inline-block;animation:tds-splash-rise 700ms ${EASE_OUT} both}`,
	"#tds-splash b>span:nth-of-type(2)>span{animation-delay:90ms}",
	"#tds-splash b>span:nth-of-type(3)>span{animation-delay:180ms}",
	"@keyframes tds-splash-rise{from{transform:translateY(110%)}to{transform:none}}",
	"#tds-splash>span>i{display:flex;gap:.33em;height:.22em}",
	`#tds-splash>span>i>i{border-radius:999px;transform-origin:left;animation:tds-splash-draw 520ms ${EASE_OUT} both}`,
	"#tds-splash>span>i>i:nth-child(1){width:2.35em;background:#a4153f;animation-delay:480ms}",
	"#tds-splash>span>i>i:nth-child(2){width:1.1em;background:#ff7a9c;animation-delay:600ms}",
	"#tds-splash>span>i>i:nth-child(3){width:.68em;background:#e9b455;animation-delay:700ms}",
	"@keyframes tds-splash-draw{from{transform:scaleX(0)}to{transform:none}}",
	"html.tds-splash-lock{overflow:hidden}",
	...SEASON_CSS
].join("");
var splashScript = `(function () {
  try {
    var d = document, r = d.documentElement, w = window, KEY = ${JSON.stringify(SPLASH_SESSION_KEY)};
    var ss, ls = null;
    try { ss = w.sessionStorage; } catch (e) { return; }
    if (!ss) return;
    try { ls = w.localStorage; } catch (e) { ls = null; }

    var comfort = false;
    if (ls) {
      try {
        var c = JSON.parse(ls.getItem(${JSON.stringify(CONSENT_KEY)}) || "null");
        comfort = !!(c && c.v === 2 && c.choices && c.choices.functional === true);
      } catch (e) { comfort = false; }
      if (!comfort) ls.removeItem(KEY);
    }

    var now = Date.now(), seen = !!ss.getItem(KEY);
    if (comfort) {
      var at = Number(ls.getItem(KEY));
      if (at > 0 && now - at < 30 * 864e5) seen = true;
      else ls.setItem(KEY, String(now));
    }
    ss.setItem(KEY, "1");
    // A decision made on this page counts at once: granted, the splash this
    // tab has shown is remembered; withdrawn, the remembered time goes.
    if (ls) w.addEventListener(${JSON.stringify(CONSENT_EVENT)}, function (e) {
      try {
        var granted = !!(e.detail && e.detail.choices && e.detail.choices.functional === true);
        if (granted) { if (!ls.getItem(KEY)) ls.setItem(KEY, String(Date.now())); }
        else ls.removeItem(KEY);
      } catch (err) { /* storage refused: nothing to remember */ }
    });
    if (seen) return;
    if (r.hasAttribute("data-no-splash") || r.hasAttribute("data-a11y-motion")) return;
    if (w.matchMedia && w.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var style = d.createElement("style");
    style.textContent = ${JSON.stringify(CSS)};
    var layer = d.createElement("div");
    layer.id = "tds-splash";
    layer.setAttribute("aria-hidden", "true");
    layer.appendChild(d.createElement("s"));
    layer.appendChild(d.createElement("u"));
    var mark = d.createElement("span");
    var name = d.createElement("b");
    ["Tracht", "Digital", "Solutions"].forEach(function (word, i) {
      if (i) name.appendChild(d.createTextNode(" "));
      var mask = d.createElement("span"), inner = d.createElement("span");
      inner.textContent = word;
      mask.appendChild(inner);
      name.appendChild(mask);
    });
    var bar = d.createElement("i");
    for (var k = 0; k < 3; k++) bar.appendChild(d.createElement("i"));
    mark.appendChild(name);
    mark.appendChild(bar);
    layer.appendChild(mark);
    (d.head || r).appendChild(style);
    r.appendChild(layer);
    r.classList.add("tds-splash-lock");

    var done = false;
    function leave() {
      if (done) return;
      done = true;
      setTimeout(function () {
        layer.classList.add("is-out");
        r.classList.remove("tds-splash-lock");
        setTimeout(function () {
          if (layer.parentNode) layer.parentNode.removeChild(layer);
          if (style.parentNode) style.parentNode.removeChild(style);
        }, 800);
      }, Math.max(0, ${SPLASH_MIN_MS} - (Date.now() - now)));
    }
    setTimeout(leave, ${SPLASH_MAX_MS});
    function ready() {
      var h = w.innerHeight, waits = [];
      d.querySelectorAll("img").forEach(function (img) {
        var b = img.getBoundingClientRect();
        if (b.bottom > 0 && b.top < h && b.width > 0 && !img.complete) {
          waits.push(new Promise(function (f) {
            img.addEventListener("load", f, { once: true });
            img.addEventListener("error", f, { once: true });
          }));
        }
      });
      if (d.fonts && d.fonts.ready) waits.push(d.fonts.ready);
      Promise.all(waits).then(leave, leave);
    }
    if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", ready, { once: true });
    else ready();
  } catch (e) { /* a splash must never break a page */ }
})();`;
// src/components/AppChrome.astro
createAstro("https://shop.tracht-digital.de");
var $$AppChrome = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$AppChrome;
	const { lang, altUrl = null } = Astro.props;
	const de = lang === "de";
	tx(lang);
	const path = Astro.url.pathname;
	const [categories, products] = await Promise.all([listCategories(lang).catch(() => []), listAllProducts({ lang }).catch(() => [])]);
	const others = propertyNav("shop", lang, homePath(lang)).filter((p) => !p.current);
	const contact = propertyContact(lang);
	const cta = translations[lang].nav.cta;
	const langHref = (code) => code === lang ? path : altUrl ?? homePath(code);
	const nameOf = (slug) => categoryName(slug, categories.find((c) => c.category === slug)?.label);
	const c = de ? {
		tabs: "App-Navigation",
		start: "Start",
		discover: "Entdecken",
		more: "Mehr",
		discoverLead: "Finden Sie das passende Produkt oder stöbern Sie nach Kategorie.",
		searchLabel: "Produkte durchsuchen",
		searchPh: "Produkt, Marke oder Einsatz",
		none: "Kein Produkt passt dazu.",
		cats: "Kategorien",
		range: "Das ganze Sortiment",
		look: "Darstellung",
		light: "Hell",
		dark: "Dunkel",
		auto: "Auto",
		language: "Sprache",
		prices: "Preise",
		elsewhere: "Mehr von Tracht Digital",
		count: (n) => n === 1 ? "1 Produkt" : `${n} Produkte`
	} : {
		tabs: "App navigation",
		start: "Home",
		discover: "Discover",
		more: "More",
		discoverLead: "Find the right product, or browse by category.",
		searchLabel: "Search the products",
		searchPh: "Product, brand or use",
		none: "No product matches that.",
		cats: "Categories",
		range: "The whole range",
		look: "Appearance",
		light: "Light",
		dark: "Dark",
		auto: "Auto",
		language: "Language",
		prices: "Prices",
		elsewhere: "More from Tracht Digital",
		count: (n) => n === 1 ? "1 product" : `${n} products`
	};
	return renderTemplate`${maybeRenderHead($$result)}<nav class="tds-tabbar" id="app-tabbar"${addAttribute(c.tabs, "aria-label")} data-astro-cid-xmtaa75r><a class="tds-tabbar__item"${addAttribute(homePath(lang), "href")}${addAttribute(`${homePath(lang)}`, "data-tab-match")} data-astro-cid-xmtaa75r><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-xmtaa75r><path d="M3 10.5 12 3l9 7.5" data-astro-cid-xmtaa75r></path><path d="M5 9.5V21h14V9.5" data-astro-cid-xmtaa75r></path><path d="M10 21v-6h4v6" data-astro-cid-xmtaa75r></path></svg><span data-astro-cid-xmtaa75r>${c.start}</span></a><button type="button" class="tds-tabbar__item" data-tab-page="discover" aria-controls="tabpage-discover" aria-expanded="false" data-astro-cid-xmtaa75r><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-xmtaa75r><circle cx="11" cy="11" r="7" data-astro-cid-xmtaa75r></circle><path d="m20 20-3.5-3.5" data-astro-cid-xmtaa75r></path></svg><span data-astro-cid-xmtaa75r>${c.discover}</span></button><button type="button" class="tds-tabbar__item" data-tab-page="more" aria-controls="tabpage-more" aria-expanded="false" data-astro-cid-xmtaa75r><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-xmtaa75r><path d="M4 7h10M18 7h2M4 17h4M12 17h8" data-astro-cid-xmtaa75r></path><circle cx="16" cy="7" r="2" data-astro-cid-xmtaa75r></circle><circle cx="10" cy="17" r="2" data-astro-cid-xmtaa75r></circle></svg><span data-astro-cid-xmtaa75r>${c.more}</span></button></nav><section class="tds-tabpage" id="tabpage-discover" data-tab-page-id="discover" aria-labelledby="tabpage-discover-title" hidden data-astro-cid-xmtaa75r><header class="tds-tabpage__head" data-astro-cid-xmtaa75r><h2 id="tabpage-discover-title" tabindex="-1" data-astro-cid-xmtaa75r>${c.discover}</h2><p data-astro-cid-xmtaa75r>${c.discoverLead}</p></header><div class="tds-tabpage__body" data-astro-cid-xmtaa75r><form class="tds-searchfield" role="search" data-astro-cid-xmtaa75r><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" data-astro-cid-xmtaa75r><circle cx="11" cy="11" r="7" data-astro-cid-xmtaa75r></circle><path d="m20 20-3.5-3.5" data-astro-cid-xmtaa75r></path></svg><label class="sr-only" for="discover-q" data-astro-cid-xmtaa75r>${c.searchLabel}</label><input id="discover-q" class="tds-searchfield__input" type="search" enterkeyhint="search" autocomplete="off"${addAttribute(c.searchPh, "placeholder")} data-autofocus data-astro-cid-xmtaa75r></form><p class="sr-only" role="status" aria-live="polite" id="discover-status" data-astro-cid-xmtaa75r></p><div class="tds-tabpage__section discover-results" id="discover-results" hidden data-astro-cid-xmtaa75r><ul class="discover-list" data-astro-cid-xmtaa75r>${products.map((p) => renderTemplate`<li${addAttribute(`${p.title} ${p.teaser} ${nameOf(p.category)}`.toLowerCase(), "data-search")} data-astro-cid-xmtaa75r><a${addAttribute(landingPageFor(p.slug, lang) ?? productPath(p.slug, lang), "href")} class="discover-hit" data-astro-cid-xmtaa75r><span class="discover-hit__meta" data-astro-cid-xmtaa75r>${nameOf(p.category)}</span><strong data-astro-cid-xmtaa75r>${p.title}</strong><small data-astro-cid-xmtaa75r>${p.teaser}</small></a></li>`)}</ul><p class="discover-empty" id="discover-empty" hidden data-astro-cid-xmtaa75r>${c.none}</p></div><div id="discover-idle" data-astro-cid-xmtaa75r>${categories.length > 0 && renderTemplate`<div class="tds-tabpage__section" data-astro-cid-xmtaa75r><p class="tds-sheet-heading" data-astro-cid-xmtaa75r>${c.cats}</p><div class="tds-tilegrid" data-astro-cid-xmtaa75r>${categories.map((cat) => renderTemplate`<a class="tds-tile"${addAttribute(categoryPath(cat.category, lang), "href")} data-astro-cid-xmtaa75r><strong data-astro-cid-xmtaa75r>${nameOf(cat.category)}</strong><small data-astro-cid-xmtaa75r>${c.count(cat.total)}</small></a>`)}</div></div>`}${products.length > 0 && renderTemplate`<div class="tds-tabpage__section" data-astro-cid-xmtaa75r><p class="tds-sheet-heading" data-astro-cid-xmtaa75r>${c.range}</p><ul class="discover-list" data-astro-cid-xmtaa75r>${products.map((p) => renderTemplate`<li data-astro-cid-xmtaa75r><a${addAttribute(landingPageFor(p.slug, lang) ?? productPath(p.slug, lang), "href")} class="discover-hit" data-astro-cid-xmtaa75r><span class="discover-hit__meta" data-astro-cid-xmtaa75r>${nameOf(p.category)}</span><strong data-astro-cid-xmtaa75r>${p.title}</strong></a></li>`)}</ul></div>`}</div></div></section><section class="tds-tabpage" id="tabpage-more" data-tab-page-id="more" aria-labelledby="tabpage-more-title" hidden data-astro-cid-xmtaa75r><header class="tds-tabpage__head" data-astro-cid-xmtaa75r><h2 id="tabpage-more-title" tabindex="-1" data-astro-cid-xmtaa75r>${c.more}</h2></header><div class="tds-tabpage__body" id="tabpage-more-body" data-astro-cid-xmtaa75r><div class="tds-tabpage__section" data-astro-cid-xmtaa75r><p class="tds-sheet-heading" data-astro-cid-xmtaa75r>${c.look}</p><div class="tds-segmented tds-segmented--icons" role="group"${addAttribute(c.look, "aria-label")} data-astro-cid-xmtaa75r><button type="button" class="tds-segmented__option" data-theme-choice="light" aria-pressed="false"${addAttribute(c.light, "aria-label")}${addAttribute(c.light, "title")} data-astro-cid-xmtaa75r><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true" data-astro-cid-xmtaa75r><circle cx="12" cy="12" r="4" data-astro-cid-xmtaa75r></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" data-astro-cid-xmtaa75r></path></svg></button><button type="button" class="tds-segmented__option" data-theme-choice="dark" aria-pressed="false"${addAttribute(c.dark, "aria-label")}${addAttribute(c.dark, "title")} data-astro-cid-xmtaa75r><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-xmtaa75r><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" data-astro-cid-xmtaa75r></path></svg></button><button type="button" class="tds-segmented__option" data-theme-choice="system" aria-pressed="false"${addAttribute(c.auto, "aria-label")}${addAttribute(c.auto, "title")} data-astro-cid-xmtaa75r><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true" data-astro-cid-xmtaa75r><circle cx="12" cy="12" r="8.5" data-astro-cid-xmtaa75r></circle><path d="M12 3.5a8.5 8.5 0 0 1 0 17Z" fill="currentColor" stroke="none" data-astro-cid-xmtaa75r></path></svg></button></div></div><div class="tds-tabpage__section" data-astro-cid-xmtaa75r><p class="tds-sheet-heading" data-astro-cid-xmtaa75r>${c.language}</p><div class="tds-segmented" role="group"${addAttribute(c.language, "aria-label")} data-astro-cid-xmtaa75r><a class="tds-segmented__option"${addAttribute(langHref("de"), "href")} hreflang="de" data-locale-link="de"${addAttribute(de ? "true" : void 0, "aria-current")} data-astro-cid-xmtaa75r>Deutsch</a><a class="tds-segmented__option"${addAttribute(langHref("en"), "href")} hreflang="en" data-locale-link="en"${addAttribute(!de ? "true" : void 0, "aria-current")} data-astro-cid-xmtaa75r>English</a></div></div><div class="tds-tabpage__section" data-astro-cid-xmtaa75r><p class="tds-sheet-heading" data-astro-cid-xmtaa75r>${c.prices}</p>${renderComponent($$result, "PriceMode", $$PriceMode, {
		"lang": lang,
		"data-astro-cid-xmtaa75r": true
	})}</div><div class="tds-tabpage__section" data-astro-cid-xmtaa75r><p class="tds-sheet-heading" data-astro-cid-xmtaa75r>${c.elsewhere}</p><div class="tds-linkgroup" data-astro-cid-xmtaa75r>${others.map((p) => renderTemplate`<a${addAttribute(p.href, "href")} data-astro-cid-xmtaa75r>${p.label}</a>`)}</div><a${addAttribute(contact, "href")} class="btn btn-primary more-cta" data-astro-cid-xmtaa75r>${cta}</a></div></div></section>${renderScript($$result, "/src/components/AppChrome.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/AppChrome.astro", void 0);
// src/components/CartWiring.astro
createAstro("https://shop.tracht-digital.de");
var $$CartWiring = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$CartWiring;
	const { lang } = Astro.props;
	const t = tx(lang).cart;
	return renderTemplate`${maybeRenderHead($$result)}<p class="sr-only" role="status" id="cart-wiring"${addAttribute(t.justAdded, "data-added")}${addAttribute(t.badge(1), "data-status-one")}${addAttribute(t.badge(2).replace("2", "{n}"), "data-status-many")}></p>${renderScript($$result, "/src/components/CartWiring.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/CartWiring.astro", void 0);
// src/layouts/Layout.astro
createAstro("https://shop.tracht-digital.de");
var $$Layout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Layout;
	const { title, description, lang = "de", altUrl = null, noindex = false, ogImage = null, ogImageAlt, ogImageWidth, ogImageHeight, ogType = "website", jsonLd = null } = Astro.props;
	const path = Astro.url.pathname.replace(/(.)\/+$/, "$1").replace(/^\/en$/, "/en/");
	const url = canonical(path);
	const alternate = altUrl && altUrl.startsWith("/") ? canonical(altUrl) : altUrl;
	const robots = noindex || isExcludedPath(path) ? "noindex, follow" : "index, follow";
	const image = ogImage ?? `${site.url}/og-default.png`;
	return renderTemplate`<!--
  data-surface selects the geometry layer from tds-shared's design library.
  This site renders the JOURNAL surface, the same file blog.tracht-digital.de
  and tools.tracht-digital.de render, so the three read as one property rather
  than three that resemble each other. Do not author radii locally.
--><html${addAttribute(lang, "lang")} data-surface="blog" data-flat class="tds-app"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="preload"${addAttribute(plus_jakarta_sans_latin_wght_normal_default, "href")} as="font" type="font/woff2" crossorigin><link rel="preload"${addAttribute(lato_latin_900_normal_default, "href")} as="font" type="font/woff2" crossorigin><link rel="preload" href="/brand/td-logomark.webp" as="image" type="image/webp" fetchpriority="high"><!-- The cross-page transition switch, as early as it can be: Chrome decides the
         incoming page's opt-in at its first render, and the stylesheet linked at the
         end of this head often arrives later (tds-shared pageTransitionOptIn). --><style>${unescapeHTML(pageTransitionOptIn)}</style><script>${unescapeHTML(pageDirectionScript)}<\/script><meta name="theme-color" content="#fafaf7" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#070a14" media="(prefers-color-scheme: dark)"><link rel="manifest" href="/manifest.webmanifest"><link rel="apple-touch-icon" href="/app-icons/apple-touch-icon.png"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Shop"><title>${pageTitle(title)}</title><meta name="description"${addAttribute(description, "content")}><link rel="canonical"${addAttribute(url, "href")}><meta name="robots"${addAttribute(`${robots}, max-image-preview:large`, "content")}>${alternate ? renderTemplate`${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": ($$result) => renderTemplate`<link rel="alternate"${addAttribute(lang === "de" ? "en" : "de", "hreflang")}${addAttribute(alternate, "href")}><link rel="alternate"${addAttribute(lang, "hreflang")}${addAttribute(url, "href")}><link rel="alternate" hreflang="x-default"${addAttribute(lang === "de" ? url : alternate, "href")}>` })}` : null}<meta property="og:type"${addAttribute(ogType, "content")}><meta property="og:site_name"${addAttribute(site.fullName, "content")}><meta property="og:title"${addAttribute(pageTitle(title), "content")}><meta property="og:description"${addAttribute(description, "content")}><meta property="og:url"${addAttribute(url, "content")}><meta property="og:image"${addAttribute(image, "content")}><meta property="og:image:alt"${addAttribute(ogImageAlt ?? title, "content")}>${ogImageWidth && renderTemplate`<meta property="og:image:width"${addAttribute(String(ogImageWidth), "content")}>`}${ogImageHeight && renderTemplate`<meta property="og:image:height"${addAttribute(String(ogImageHeight), "content")}>`}${ogImageWidth && renderTemplate`<meta property="og:image:type" content="image/webp">`}<meta property="og:locale"${addAttribute(lang === "en" ? "en_GB" : "de_DE", "content")}><meta property="og:locale:alternate"${addAttribute(lang === "en" ? "de_DE" : "en_GB", "content")}><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"${addAttribute(pageTitle(title), "content")}><meta name="twitter:description"${addAttribute(description, "content")}><meta name="twitter:image"${addAttribute(image, "content")}><meta name="twitter:image:alt"${addAttribute(ogImageAlt ?? title, "content")}><meta name="author"${addAttribute(site.legalName, "content")}><link rel="icon" type="image/png" href="/favicon-tds-2026.png" sizes="64x64"><meta${addAttribute(API_BASE_META, "name")}${addAttribute(apiBase$1(), "content")}><script>${unescapeHTML(themeBootstrapScript)}<\/script><script>${unescapeHTML(splashScript)}<\/script><script>${unescapeHTML(errorBounceScript)}<\/script><script>${unescapeHTML(offscreenAnimationScript)}<\/script><script>${unescapeHTML(hoverTipScript)}<\/script>${jsonLd ? renderTemplate`<script type="application/ld+json">${unescapeHTML(serializeJsonLd(jsonLd))}<\/script>` : null}<script type="speculationrules">${unescapeHTML(speculationRules([
		"/warenkorb",
		"/kasse",
		"/bestellung",
		"/go/",
		"/en/cart",
		"/en/checkout",
		"/en/order"
	]))}<\/script>${renderHead($$result)}</head><body><a class="tds-skip-link" href="#main">${translations[lang].a11y.skipToContent}</a>${renderComponent($$result, "Header", $$Header, {
		"lang": lang,
		"altUrl": altUrl
	})}<main class="tds-shell shop-main" id="main" tabindex="-1">${renderSlot($$result, $$slots["default"])}</main>${renderComponent($$result, "Footer", $$Footer, { "lang": lang })}${renderComponent($$result, "AppChrome", $$AppChrome, {
		"lang": lang,
		"altUrl": altUrl
	})}${renderComponent($$result, "CartWiring", $$CartWiring, { "lang": lang })}${renderScript($$result, "/src/layouts/Layout.astro?astro&type=script&index=0&lang.ts")}${renderScript($$result, "/src/layouts/Layout.astro?astro&type=script&index=1&lang.ts")}${renderScript($$result, "/src/layouts/Layout.astro?astro&type=script&index=2&lang.ts")}${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": ($$result) => renderTemplate`${unescapeHTML(consentBannerHostMarkup({
		lang,
		categories: ["analytics"],
		privacyUrl: legalPath("datenschutz", lang),
		imprintUrl: legalPath("impressum", lang)
	}))}` })}${renderScript($$result, "/src/layouts/Layout.astro?astro&type=script&index=3&lang.ts")}</body></html>`;
}, "/src/layouts/Layout.astro", void 0);
export { onCartChange as a, setQuantity as c, createComponent as d, clearCart as i, translations as l, $$PriceMode as n, readCart as o, apiBase as r, removeFromCart as s, $$Layout as t, renderScript as u };
