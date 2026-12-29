import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { _ as renderTemplate, l as renderComponent, v as maybeRenderHead } from "./server_BADjTp-l.mjs";
import { t as createComponent } from "./astro-component_hZAshxP8.mjs";
import { t as $$BaseLayout } from "./BaseLayout_6A9YE9-U.mjs";
import { t as $$NoteRow } from "./NoteRow_Bd4aJU0o.mjs";
import { t as $$CategoryNav } from "./CategoryNav_DrtlpbP1.mjs";
import { r as getPublishedNotes, t as countByCategory } from "./notes_BrI5ZDrZ.mjs";
// src/pages/notes/index.astro
var notes_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const notes = await getPublishedNotes();
	const counts = countByCategory(notes);
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": "手记",
		"description": "生活、学习与工作中的手记，来自余白。",
		"section": "notes"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<header class="page-head container"><p class="eyebrow">ALL NOTES</p><div class="page-head__row"><h1>手记</h1><p class="page-head__lead">把值得留下的片刻写下来。关于生活，关于学习，也关于工作。</p></div></header><section class="container page-section">${renderComponent($$result, "CategoryNav", $$CategoryNav, {
		"current": "all",
		"counts": counts
	})}${notes.length > 0 ? renderTemplate`<div class="note-list note-list--page">${notes.map((note) => renderTemplate`${renderComponent($$result, "NoteRow", $$NoteRow, {
		"note": note,
		"level": 2
	})}`)}</div>` : renderTemplate`<p class="empty-note">还没有手记，第一页正等着被写下。</p>`}</section>` })}`;
}, "/src/pages/notes/index.astro", void 0);
var $$file = "E:/DSH-Projects/WebBlog/src/pages/notes/index.astro";
var $$url = "/yubai/notes/";
// \0virtual:astro:page:src/pages/notes/index@_@astro
var page = () => notes_exports;
export { page };
