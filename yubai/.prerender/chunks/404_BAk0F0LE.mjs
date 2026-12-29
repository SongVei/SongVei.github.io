import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { S as addAttribute, _ as renderTemplate, l as renderComponent, v as maybeRenderHead } from "./server_BADjTp-l.mjs";
import { t as createComponent } from "./astro-component_hZAshxP8.mjs";
import { n as $$Arrow, t as $$BaseLayout } from "./BaseLayout_6A9YE9-U.mjs";
import { s as href } from "./site_D5CgPGji.mjs";
// src/pages/404.astro
var _404_exports = /* @__PURE__ */ __exportAll({
	default: () => $$404,
	file: () => $$file,
	url: () => $$url
});
var $$404 = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": "这一页留白了",
		"description": "没有找到这一页。",
		"noindex": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="not-found"><div class="container"><p class="eyebrow">404 <span aria-hidden="true">·</span> LOST PAGE</p><h1>这一页，<br>留白了。</h1><p class="not-found__text">你要找的文字可能被移走了，也可能还没有写下。不如回到开头，慢慢翻。</p><a class="button"${addAttribute(href("/"), "href")}><span>回到首页</span>${renderComponent($$result, "Arrow", $$Arrow, { "class": "button__arrow" })}</a></div></section>` })}`;
}, "/src/pages/404.astro", void 0);
var $$file = "E:/DSH-Projects/WebBlog/src/pages/404.astro";
var $$url = "/yubai/404/";
// \0virtual:astro:page:src/pages/404@_@astro
var page = () => _404_exports;
export { page };
