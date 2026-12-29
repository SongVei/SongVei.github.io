import { S as addAttribute, T as createRenderInstruction, _ as renderTemplate, l as renderComponent, m as renderSlot, v as maybeRenderHead, w as unescapeHTML, y as renderHead } from "./server_BADjTp-l.mjs";
import { J as UnavailableAstroGlobal, Q as AstroError } from "./errors-data_B5nXIevT.mjs";
import { t as createComponent } from "./astro-component_hZAshxP8.mjs";
import { a as SITE_URL, i as SITE, o as absoluteUrl, r as NAV, s as href } from "./site_D5CgPGji.mjs";
// node_modules/.pnpm/@astrojs+runtime@0.1.5/node_modules/@astrojs/runtime/dist/internal/server/astro-global.js
var ASTRO_GENERATOR = `Astro v7.5.3`;
function createError(name) {
	return new AstroError({
		...UnavailableAstroGlobal,
		message: UnavailableAstroGlobal.message(name)
	});
}
function createAstro(site) {
	return {
		get site() {
			console.warn(`Astro.site inside getStaticPaths is deprecated and will be removed in a future major version of Astro. Use import.meta.env.SITE instead`);
			return site ? new URL(site) : void 0;
		},
		get generator() {
			console.warn(`Astro.generator inside getStaticPaths is deprecated and will be removed in a future major version of Astro.`);
			return ASTRO_GENERATOR;
		},
		get callAction() {
			throw createError("callAction");
		},
		get clientAddress() {
			throw createError("clientAddress");
		},
		get cookies() {
			throw createError("cookies");
		},
		get csp() {
			throw createError("csp");
		},
		get currentLocale() {
			throw createError("currentLocale");
		},
		get getActionResult() {
			throw createError("getActionResult");
		},
		get isPrerendered() {
			throw createError("isPrerendered");
		},
		get locals() {
			throw createError("locals");
		},
		get originPathname() {
			throw createError("originPathname");
		},
		get params() {
			throw createError("params");
		},
		get preferredLocale() {
			throw createError("preferredLocale");
		},
		get preferredLocaleList() {
			throw createError("preferredLocaleList");
		},
		get props() {
			throw createError("props");
		},
		get redirect() {
			throw createError("redirect");
		},
		get request() {
			throw createError("request");
		},
		get response() {
			throw createError("response");
		},
		get rewrite() {
			throw createError("rewrite");
		},
		get routePattern() {
			throw createError("routePattern");
		},
		get self() {
			throw createError("self");
		},
		get slots() {
			throw createError("slots");
		},
		get url() {
			throw createError("url");
		},
		get session() {
			throw createError("session");
		},
		get cache() {
			throw createError("cache");
		},
		get logger() {
			throw createError("logger");
		}
	};
}
// node_modules/.pnpm/@astrojs+runtime@0.1.5/node_modules/@astrojs/runtime/dist/internal/server/render/script.js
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
var $$Arrow = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Arrow;
	const { class: className = "" } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<svg${addAttribute(className, "class")} viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3.5 10h12M11 5.5 15.5 10 11 14.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;
}, "/src/components/Arrow.astro", void 0);
// src/components/SiteFooter.astro
var $$SiteFooter = createComponent(($$result, $$props, $$slots) => {
	const year = (/* @__PURE__ */ new Date()).getFullYear();
	return renderTemplate`${maybeRenderHead($$result)}<footer class="site-footer"><div class="container"><div class="site-footer__top"><p class="eyebrow">END NOTE</p><a class="site-footer__motto"${addAttribute(href("/"), "href")}>${SITE.tagline}</a></div><div class="site-footer__bottom"><p class="site-footer__copy">© ${year} ${SITE.author} <span aria-hidden="true">·</span><span>${SITE.name}</span></p><nav aria-label="页脚导航"><ul class="site-footer__links"><li><a${addAttribute(href("/notes/"), "href")}>手记</a></li><li><a${addAttribute(href("/moments/"), "href")}>片刻</a></li><li><a${addAttribute(href("/archive/"), "href")}>归档</a></li><li><a${addAttribute(href("/about/"), "href")}>关于</a></li><li><a${addAttribute(href("/rss.xml"), "href")}>RSS</a></li><li><a${addAttribute(SITE.github, "href")} target="_blank" rel="me noopener">GitHub</a></li><li><a${addAttribute(SITE.legacy, "href")} target="_blank" rel="noopener">旧站</a></li></ul></nav></div></div></footer>`;
}, "/src/components/SiteFooter.astro", void 0);
var $$BrandMark = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BrandMark;
	const { class: className = "" } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<svg${addAttribute(className, "class")} viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect x="5.5" y="4.5" width="21" height="23" stroke="currentColor" stroke-width="1.4"></rect><rect x="22.5" y="4.5" width="4" height="7" fill="var(--accent)"></rect><circle cx="16" cy="17" r="2.4" fill="currentColor"></circle></svg>`;
}, "/src/components/BrandMark.astro", void 0);
var $$SiteHeader = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SiteHeader;
	const { section } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<header class="site-header" data-site-header><div class="container site-header__inner"><a class="brand"${addAttribute(href("/"), "href")}${addAttribute(`${SITE.name} · 首页`, "aria-label")}>${renderComponent($$result, "BrandMark", $$BrandMark, { "class": "brand__mark" })}<span class="brand__word">${SITE.name}</span><span class="brand__latin">${SITE.latin}</span></a><div class="site-header__actions"><nav aria-label="主导航"><ul class="site-nav">${NAV.map((item) => renderTemplate`<li><a class="site-nav__link"${addAttribute(item.href, "href")}${addAttribute(section === item.section ? "page" : void 0, "aria-current")}>${item.label}</a></li>`)}</ul></nav><button class="theme-toggle" type="button" data-theme-toggle aria-label="切换至深色模式" title="切换深浅色"><svg class="theme-toggle__icon theme-toggle__icon--sun" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="3.4" stroke="currentColor" stroke-width="1.4"></circle><path d="M10 1.8v2M10 16.2v2M1.8 10h2M16.2 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M15.8 4.2l-1.4 1.4M5.6 14.4l-1.4 1.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"></path></svg><svg class="theme-toggle__icon theme-toggle__icon--moon" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M16 12.2A6.7 6.7 0 0 1 7.8 4a6.8 6.8 0 1 0 8.2 8.2Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"></path></svg></button></div></div></header>`;
}, "/src/components/SiteHeader.astro", void 0);
var $$BaseLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BaseLayout;
	const { title, description = SITE.description, section, image = "/og-cover.png", article = false, publishedTime, updatedTime, noindex = false } = Astro.props;
	const pageTitle = title === SITE.name ? `${SITE.name} — ${SITE.tagline.replace(/。$/, "")}` : `${title} — ${SITE.name}`;
	const canonical = new URL(Astro.url.pathname, SITE_URL).href;
	const imageUrl = absoluteUrl(image);
	const homeUrl = absoluteUrl("/");
	const structuredData = article && publishedTime ? {
		"@context": "https://schema.org",
		"@type": "BlogPosting",
		headline: title,
		description,
		datePublished: publishedTime,
		dateModified: updatedTime ?? publishedTime,
		inLanguage: "zh-CN",
		image: imageUrl,
		mainEntityOfPage: canonical,
		author: {
			"@type": "Person",
			name: SITE.author,
			url: SITE.github
		}
	} : {
		"@context": "https://schema.org",
		"@type": "WebSite",
		name: SITE.name,
		alternateName: SITE.latin,
		url: homeUrl,
		description: SITE.description,
		inLanguage: "zh-CN",
		author: {
			"@type": "Person",
			name: SITE.author,
			url: SITE.github
		}
	};
	return renderTemplate`<html lang="zh-CN" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${pageTitle}</title><meta name="description"${addAttribute(description, "content")}><meta name="author"${addAttribute(SITE.author, "content")}>${noindex && renderTemplate`<meta name="robots" content="noindex">`}<link rel="canonical"${addAttribute(canonical, "href")}><link rel="icon" type="image/svg+xml"${addAttribute(href("/favicon.svg"), "href")}><link rel="alternate" type="application/rss+xml"${addAttribute(`${SITE.name} · RSS`, "title")}${addAttribute(href("/rss.xml"), "href")}><meta property="og:site_name"${addAttribute(SITE.name, "content")}><meta property="og:locale" content="zh_CN"><meta property="og:type"${addAttribute(article ? "article" : "website", "content")}><meta property="og:title"${addAttribute(pageTitle, "content")}><meta property="og:description"${addAttribute(description, "content")}><meta property="og:url"${addAttribute(canonical, "content")}><meta property="og:image"${addAttribute(imageUrl, "content")}><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt"${addAttribute(`${SITE.name} — ${SITE.tagline}`, "content")}>${publishedTime && renderTemplate`<meta property="article:published_time"${addAttribute(publishedTime, "content")}>`}<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"${addAttribute(pageTitle, "content")}><meta name="twitter:description"${addAttribute(description, "content")}><meta name="twitter:image"${addAttribute(imageUrl, "content")}><meta name="theme-color" content="#f3efe6"><script>
      (() => {
        const key = 'yubai-theme';
        let theme;
        try {
          theme = localStorage.getItem(key);
        } catch {}
        if (theme !== 'dark' && theme !== 'light') {
          theme = window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light';
        }
        document.documentElement.dataset.theme = theme;
      })();
    <\/script><script type="application/ld+json">${unescapeHTML(JSON.stringify(structuredData).replace(/</g, "\\u003c"))}<\/script>${renderHead($$result)}</head><body><a class="skip-link" href="#main">跳到正文</a>${article && renderTemplate`<div class="reading-progress" aria-hidden="true"><span data-reading-progress></span></div>`}${renderComponent($$result, "SiteHeader", $$SiteHeader, { "section": section })}<main id="main" class="site-main" tabindex="-1">${renderSlot($$result, $$slots["default"])}</main>${renderComponent($$result, "SiteFooter", $$SiteFooter, {})}${renderScript($$result, "/src/layouts/BaseLayout.astro?astro&type=script&index=0&lang.ts")}</body></html>`;
}, "/src/layouts/BaseLayout.astro", void 0);
export { createAstro as i, $$Arrow as n, renderScript as r, $$BaseLayout as t };
