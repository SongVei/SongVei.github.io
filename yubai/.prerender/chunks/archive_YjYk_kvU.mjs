import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { S as addAttribute, _ as renderTemplate, l as renderComponent, v as maybeRenderHead } from "./server_BADjTp-l.mjs";
import { t as createComponent } from "./astro-component_hZAshxP8.mjs";
import { n as $$Arrow, t as $$BaseLayout } from "./BaseLayout_6A9YE9-U.mjs";
import { n as formatDate, r as getPublishedNotes } from "./notes_BrI5ZDrZ.mjs";
import { s as href, t as CATEGORIES } from "./site_D5CgPGji.mjs";
// src/pages/archive.astro
var archive_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Archive,
	file: () => $$file,
	url: () => $$url
});
var $$Archive = createComponent(async ($$result, $$props, $$slots) => {
	const notes = await getPublishedNotes();
	const years = [...new Set(notes.map((note) => note.data.publishedAt.slice(0, 4)))];
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": "归档",
		"description": "按时间回看余白里的每一篇手记。",
		"section": "archive"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<header class="page-head container"><p class="eyebrow">ARCHIVE</p><div class="page-head__row"><h1>归档</h1><p class="page-head__lead">时间是一条不回头的线。这里按年份收好每一篇手记，共 ${notes.length} 篇。</p></div></header><div class="container page-section archive">${years.map((year) => {
		const yearNotes = notes.filter((note) => note.data.publishedAt.slice(0, 4) === year);
		return renderTemplate`<section class="archive-year"${addAttribute(`year-${year}`, "aria-labelledby")}><header class="archive-year__head"><h2${addAttribute(`year-${year}`, "id")}>${year}</h2><span>${yearNotes.length} 篇</span></header><div class="archive-list">${yearNotes.map((note) => renderTemplate`<a class="archive-row"${addAttribute(href(`/notes/${note.id.replace(/\.mdx?$/, "")}/`), "href")}><time${addAttribute(note.data.publishedAt, "datetime")}>${formatDate(note.data.publishedAt)}</time><span${addAttribute(["archive-row__cat", `cat-${note.data.category}`], "class:list")}>${CATEGORIES[note.data.category].label}</span><span class="archive-row__title">${note.data.title}</span>${renderComponent($$result, "Arrow", $$Arrow, { "class": "archive-row__arrow" })}</a>`)}</div></section>`;
	})}</div>` })}`;
}, "/src/pages/archive.astro", void 0);
var $$file = "E:/DSH-Projects/WebBlog/src/pages/archive.astro";
var $$url = "/yubai/archive/";
// \0virtual:astro:page:src/pages/archive@_@astro
var page = () => archive_exports;
export { page };
