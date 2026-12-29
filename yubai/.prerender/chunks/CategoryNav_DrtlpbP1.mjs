import { S as addAttribute, _ as renderTemplate, v as maybeRenderHead } from "./server_BADjTp-l.mjs";
import { t as createComponent } from "./astro-component_hZAshxP8.mjs";
import { i as createAstro } from "./BaseLayout_6A9YE9-U.mjs";
import { n as CATEGORY_KEYS, s as href, t as CATEGORIES } from "./site_D5CgPGji.mjs";
// src/components/CategoryNav.astro
createAstro("https://songvei.github.io");
var $$CategoryNav = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$CategoryNav;
	const { current = "all", counts } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<nav class="filter-nav" aria-label="按分类浏览"><a${addAttribute(["filter-nav__link"], "class:list")}${addAttribute(href("/notes/"), "href")}${addAttribute(current === "all" ? "page" : void 0, "aria-current")}>全部 <span class="filter-nav__count">${counts.all}</span></a>${CATEGORY_KEYS.map((key) => renderTemplate`<a${addAttribute(["filter-nav__link"], "class:list")}${addAttribute(href(`/categories/${key}/`), "href")}${addAttribute(current === key ? "page" : void 0, "aria-current")}><span${addAttribute(["cat-dot", `cat-${key}`], "class:list")} aria-hidden="true"></span>${CATEGORIES[key].label}<span class="filter-nav__count">${counts[key]}</span></a>`)}</nav>`;
}, "/src/components/CategoryNav.astro", void 0);
export { $$CategoryNav as t };
