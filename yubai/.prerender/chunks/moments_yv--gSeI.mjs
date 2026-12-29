import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { S as addAttribute, _ as renderTemplate, l as renderComponent, v as maybeRenderHead } from "./server_BADjTp-l.mjs";
import { t as createComponent } from "./astro-component_hZAshxP8.mjs";
import { n as $$Arrow, t as $$BaseLayout } from "./BaseLayout_6A9YE9-U.mjs";
import { t as $$MomentFeed } from "./MomentFeed_CxiIwQUI.mjs";
import { t as MOMENTS } from "./moments_DKbZUqH-.mjs";
import { s as href } from "./site_D5CgPGji.mjs";
// src/pages/moments.astro
var moments_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Moments,
	file: () => $$file,
	url: () => $$url
});
var $$Moments = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": "片刻",
		"description": "一些还没有长成文章的小念头。来自余白，更新得很随意。",
		"section": "moments"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<header class="page-head container moments-head"><p class="eyebrow">MOMENTS</p><div class="page-head__row"><h1>片刻</h1><p class="page-head__lead">一些还没有长成文章的小念头。短一点，也没关系。</p></div></header><section class="container page-section moments-page"><div class="moments-toolbar"><p class="moments-toolbar__count"><span data-moment-count>—</span> 条片刻</p><a class="button"${addAttribute(href("/studio/"), "href")}><span>写一条片刻</span>${renderComponent($$result, "Arrow", $$Arrow, { "class": "button__arrow" })}</a></div>${renderComponent($$result, "MomentFeed", $$MomentFeed, { "limit": 500 })}<p class="moments-source">想修改或删除某一条？可以到<a${addAttribute(MOMENTS.issuesUrl, "href")} target="_blank" rel="noopener">GitHub Issues</a>里管理。</p></section>` })}`;
}, "/src/pages/moments.astro", void 0);
var $$file = "E:/DSH-Projects/WebBlog/src/pages/moments.astro";
var $$url = "/yubai/moments/";
// \0virtual:astro:page:src/pages/moments@_@astro
var page = () => moments_exports;
export { page };
