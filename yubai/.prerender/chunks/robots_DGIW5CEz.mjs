import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { o as absoluteUrl } from "./site_D5CgPGji.mjs";
// src/pages/robots.txt.ts
var robots_txt_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var GET = () => {
	const body = [
		"User-agent: *",
		"Allow: /",
		"",
		`Sitemap: ${absoluteUrl("/sitemap-index.xml")}`,
		""
	].join("\n");
	return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
// \0virtual:astro:page:src/pages/robots.txt@_@ts
var page = () => robots_txt_exports;
export { page };
