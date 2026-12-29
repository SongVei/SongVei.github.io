import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { S as addAttribute, _ as renderTemplate, l as renderComponent, v as maybeRenderHead } from "./server_BADjTp-l.mjs";
import { t as createComponent } from "./astro-component_hZAshxP8.mjs";
import { i as createAstro, n as $$Arrow, t as $$BaseLayout } from "./BaseLayout_6A9YE9-U.mjs";
import { a as noteSlug, i as noteHref, n as formatDate, o as readingMinutes, r as getPublishedNotes, s as render } from "./notes_BrI5ZDrZ.mjs";
import { s as href, t as CATEGORIES } from "./site_D5CgPGji.mjs";
// src/pages/notes/[...slug].astro
var ____slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Component,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://songvei.github.io");
async function getStaticPaths() {
	return (await getPublishedNotes()).map((note) => ({
		params: { slug: noteSlug(note) },
		props: { note }
	}));
}
var $$Component = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Component;
	const { note } = Astro.props;
	const { Content } = await render(note);
	const notes = await getPublishedNotes();
	const index = notes.findIndex((item) => item.id === note.id);
	const newer = index > 0 ? notes[index - 1] : void 0;
	const older = index >= 0 && index < notes.length - 1 ? notes[index + 1] : void 0;
	const category = CATEGORIES[note.data.category];
	const minutes = readingMinutes(note);
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": note.data.title,
		"description": note.data.description,
		"section": "notes",
		"article": true,
		"publishedTime": note.data.publishedAt,
		"updatedTime": note.data.updatedAt
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<article class="article"><header class="article__header container container--narrow"><a class="back-link"${addAttribute(href("/notes/"), "href")}>${renderComponent($$result, "Arrow", $$Arrow, { "class": "back-link__arrow" })}全部手记</a><div class="article__meta"><a${addAttribute(["article__category", `cat-${note.data.category}`], "class:list")}${addAttribute(href(`/categories/${note.data.category}/`), "href")}><span class="cat-dot" aria-hidden="true"></span>${category.label}</a><time${addAttribute(note.data.publishedAt, "datetime")}>${formatDate(note.data.publishedAt, "long")}</time><span>${minutes} 分钟阅读</span></div><h1 class="article__title">${note.data.title}</h1><p class="article__description">${note.data.description}</p>${note.data.updatedAt && note.data.updatedAt !== note.data.publishedAt && renderTemplate`<p class="article__updated">更新于 ${formatDate(note.data.updatedAt, "long")}</p>`}</header><div class="article__body container container--narrow prose">${renderComponent($$result, "Content", Content, {})}</div><footer class="article__footer container container--narrow">${note.data.tags.length > 0 && renderTemplate`<div class="article__tags" aria-label="标签">${note.data.tags.map((tag) => renderTemplate`<span class="tag">#${tag}</span>`)}</div>`}${(older || newer) && renderTemplate`<nav class="pager" aria-label="相邻手记">${older ? renderTemplate`<a class="pager__item pager__item--older"${addAttribute(noteHref(older), "href")}><span class="pager__label">${renderComponent($$result, "Arrow", $$Arrow, { "class": "pager__arrow pager__arrow--back" })}更早的一篇</span><strong>${older.data.title}</strong></a>` : renderTemplate`<span></span>`}${newer ? renderTemplate`<a class="pager__item pager__item--newer"${addAttribute(noteHref(newer), "href")}><span class="pager__label">更新的一篇${renderComponent($$result, "Arrow", $$Arrow, { "class": "pager__arrow" })}</span><strong>${newer.data.title}</strong></a>` : renderTemplate`<span></span>`}</nav>`}</footer></article>` })}`;
}, "/src/pages/notes/[...slug].astro", void 0);
var $$file = "E:/DSH-Projects/WebBlog/src/pages/notes/[...slug].astro";
var $$url = "/yubai/notes/[...slug]/";
// \0virtual:astro:page:src/pages/notes/[...slug]@_@astro
var page = () => ____slug__exports;
export { page };
