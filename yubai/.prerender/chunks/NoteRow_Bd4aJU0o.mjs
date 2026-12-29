import { S as addAttribute, _ as renderTemplate, l as renderComponent, v as maybeRenderHead } from "./server_BADjTp-l.mjs";
import { t as createComponent } from "./astro-component_hZAshxP8.mjs";
import { i as createAstro, n as $$Arrow } from "./BaseLayout_6A9YE9-U.mjs";
import { t as CATEGORIES } from "./site_D5CgPGji.mjs";
import { i as noteHref, n as formatDate, o as readingMinutes } from "./notes_BrI5ZDrZ.mjs";
// src/components/NoteRow.astro
createAstro("https://songvei.github.io");
var $$NoteRow = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$NoteRow;
	const { note, level = 2 } = Astro.props;
	const category = CATEGORIES[note.data.category];
	const Heading = `h${level}`;
	return renderTemplate`${maybeRenderHead($$result)}<article class="note-row"><a class="note-row__link"${addAttribute(noteHref(note), "href")}><div class="note-row__meta"><time${addAttribute(note.data.publishedAt, "datetime")}>${formatDate(note.data.publishedAt)}</time><span${addAttribute(["note-row__category", `cat-${note.data.category}`], "class:list")}><span class="cat-dot" aria-hidden="true"></span>${category.label}</span><span class="note-row__read">${readingMinutes(note)} 分钟</span></div><div class="note-row__main">${renderComponent($$result, "Heading", Heading, { "class": "note-row__title" }, { "default": ($$result) => renderTemplate`${note.data.title}` })}<p class="note-row__desc">${note.data.description}</p></div><span class="note-row__arrow" aria-hidden="true">${renderComponent($$result, "Arrow", $$Arrow, {})}</span></a></article>`;
}, "/src/components/NoteRow.astro", void 0);
export { $$NoteRow as t };
