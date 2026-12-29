import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import rss from "@astrojs/rss";
import { a as noteSlug, r as getPublishedNotes } from "./notes_BrI5ZDrZ.mjs";
import { i as SITE, o as absoluteUrl } from "./site_D5CgPGji.mjs";
// src/pages/rss.xml.ts
var rss_xml_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var GET = async () => {
	const notes = await getPublishedNotes();
	return rss({
		title: `${SITE.name} — ${SITE.tagline.replace(/。$/, "")}`,
		description: SITE.description,
		site: absoluteUrl("/"),
		items: notes.map((note) => ({
			title: note.data.title,
			description: note.data.description,
			pubDate: /* @__PURE__ */ new Date(`${note.data.publishedAt}T00:00:00+08:00`),
			link: absoluteUrl(`/notes/${noteSlug(note)}/`),
			categories: note.data.tags
		})),
		customData: "<language>zh-CN</language>"
	});
};
// \0virtual:astro:page:src/pages/rss.xml@_@ts
var page = () => rss_xml_exports;
export { page };
