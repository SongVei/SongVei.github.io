import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { S as addAttribute, _ as renderTemplate, l as renderComponent, v as maybeRenderHead } from "./server_BADjTp-l.mjs";
import { t as createComponent } from "./astro-component_hZAshxP8.mjs";
import { i as createAstro, t as $$BaseLayout } from "./BaseLayout_6A9YE9-U.mjs";
import { t as $$CategoryNav } from "./CategoryNav_DrtlpbP1.mjs";
import { t as $$NoteRow } from "./NoteRow_Bd4aJU0o.mjs";
import { r as getPublishedNotes, t as countByCategory } from "./notes_BrI5ZDrZ.mjs";
import { n as CATEGORY_KEYS, t as CATEGORIES } from "./site_D5CgPGji.mjs";
// src/pages/categories/[category].astro
var _category__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Category,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://songvei.github.io");
async function getStaticPaths() {
	return CATEGORY_KEYS.map((category) => ({
		params: { category },
		props: { category }
	}));
}
var $$Category = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Category;
	const { category } = Astro.props;
	const categoryData = CATEGORIES[category];
	const allNotes = await getPublishedNotes();
	const notes = allNotes.filter((note) => note.data.category === category);
	const counts = countByCategory(allNotes);
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `${categoryData.label} · 手记`,
		"description": categoryData.description,
		"section": "notes"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<header${addAttribute(["page-head container", `cat-${category}`], "class:list")}><p class="eyebrow">${categoryData.latin} <span aria-hidden="true">/</span> NOTES</p><div class="page-head__row"><h1>${categoryData.label}</h1><p class="page-head__lead">${categoryData.description}</p></div></header><section class="container page-section">${renderComponent($$result, "CategoryNav", $$CategoryNav, {
		"current": category,
		"counts": counts
	})}${notes.length > 0 ? renderTemplate`<div class="note-list note-list--page">${notes.map((note) => renderTemplate`${renderComponent($$result, "NoteRow", $$NoteRow, {
		"note": note,
		"level": 2
	})}`)}</div>` : renderTemplate`<p class="empty-note">这个抽屉还空着，慢慢来。</p>`}</section>` })}`;
}, "/src/pages/categories/[category].astro", void 0);
var $$file = "E:/DSH-Projects/WebBlog/src/pages/categories/[category].astro";
var $$url = "/yubai/categories/[category]/";
// \0virtual:astro:page:src/pages/categories/[category]@_@astro
var page = () => _category__exports;
export { page };
