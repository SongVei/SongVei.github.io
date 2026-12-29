import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { S as addAttribute, _ as renderTemplate, l as renderComponent, v as maybeRenderHead } from "./server_BADjTp-l.mjs";
import { t as createComponent } from "./astro-component_hZAshxP8.mjs";
import { n as $$Arrow, r as renderScript, t as $$BaseLayout } from "./BaseLayout_6A9YE9-U.mjs";
import { t as $$MomentFeed } from "./MomentFeed_CxiIwQUI.mjs";
import { t as $$NoteRow } from "./NoteRow_Bd4aJU0o.mjs";
import { r as getPublishedNotes, t as countByCategory } from "./notes_BrI5ZDrZ.mjs";
import { i as SITE, n as CATEGORY_KEYS, s as href, t as CATEGORIES } from "./site_D5CgPGji.mjs";
// src/components/DayDial.astro
var $$DayDial = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<figure class="day-dial" data-day-dial><div class="day-dial__stage"><svg class="day-dial__svg" viewBox="0 0 440 440" aria-hidden="true"><circle class="day-dial__ring" cx="220" cy="220" r="204"></circle><circle class="day-dial__progress" cx="220" cy="220" r="204" pathLength="100" transform="rotate(-90 220 220)"></circle>${Array.from({ length: 60 }, (_, index) => renderTemplate`<line${addAttribute(["day-dial__tick", { "day-dial__tick--major": index % 5 === 0 }], "class:list")} x1="220" y1="30" x2="220"${addAttribute(index % 5 === 0 ? "40" : "34", "y2")}${addAttribute(`rotate(${index * 6} 220 220)`, "transform")}></line>`)}<g class="day-dial__marker"><circle class="day-dial__halo" cx="220" cy="16" r="15"></circle><circle class="day-dial__dot" cx="220" cy="16" r="5.5"></circle></g></svg><div class="day-dial__center"><span class="day-dial__eyebrow">此刻</span><time class="day-dial__time" data-dial-time>--:--</time><span class="day-dial__date" data-dial-date>十二月二十九日 · 星期二</span><span class="day-dial__phase" data-dial-phase>给今天留一点余白。</span></div></div><figcaption class="day-dial__caption"><span>THE PRESENT MOMENT</span><span aria-hidden="true">/</span><span>此刻即全部</span></figcaption></figure>${renderScript($$result, "/src/components/DayDial.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/DayDial.astro", void 0);
// src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const notes = await getPublishedNotes();
	const recentNotes = notes.slice(0, 4);
	const counts = countByCategory(notes);
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": SITE.name,
		"description": SITE.description
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="hero"><div class="container hero__inner"><div class="hero__copy"><p class="eyebrow hero__eyebrow"><span class="eyebrow__line" aria-hidden="true"></span>私人手记 · 自 ${SITE.since} 年</p><h1 class="hero__title">在忙碌之间，<br>留一点<span class="hero__accent">余白</span>。</h1><p class="hero__lead">记录生活里忽然亮起的片刻，也整理学习与工作中慢慢长出来的想法。这里不追赶，只把值得留下的东西写下来。</p><div class="hero__actions"><a class="button"${addAttribute(href("/notes/"), "href")}><span>读一读手记</span>${renderComponent($$result, "Arrow", $$Arrow, { "class": "button__arrow" })}</a><a class="quiet-link"${addAttribute(href("/about/"), "href")}>为什么叫「余白」</a></div></div><div class="hero__art">${renderComponent($$result, "DayDial", $$DayDial, {})}</div></div><div class="container hero__foot"><p><span>生活</span><span aria-hidden="true">/</span><span>学习</span><span aria-hidden="true">/</span><span>工作</span></p><p>${notes.length} 篇手记 <span aria-hidden="true">·</span> 慢慢更新</p></div></section><section class="section home-notes" aria-labelledby="recent-heading"><div class="container"><header class="section-head"><div><p class="eyebrow">RECENT NOTES</p><h2 id="recent-heading">最近写下</h2></div><a class="text-link"${addAttribute(href("/notes/"), "href")}>全部手记${renderComponent($$result, "Arrow", $$Arrow, {})}</a></header>${recentNotes.length > 0 ? renderTemplate`<div class="note-list">${recentNotes.map((note) => renderTemplate`${renderComponent($$result, "NoteRow", $$NoteRow, {
		"note": note,
		"level": 3
	})}`)}</div>` : renderTemplate`<p class="empty-note">第一页还空着，等下一篇手记落下。</p>`}</div></section><section class="moments-section" aria-labelledby="home-moments-heading"><div class="container moments-home"><div class="moments-home__intro"><p class="eyebrow">MOMENTS</p><h2 id="home-moments-heading">片刻</h2><p class="moments-home__lead">还没有长成文章的小念头，短一点也没关系。</p><div class="moments-home__links"><a class="text-link"${addAttribute(href("/moments/"), "href")}>全部片刻${renderComponent($$result, "Arrow", $$Arrow, {})}</a><a class="text-link"${addAttribute(href("/studio/"), "href")}>写一条${renderComponent($$result, "Arrow", $$Arrow, {})}</a></div></div><div class="moments-home__feed">${renderComponent($$result, "MomentFeed", $$MomentFeed, { "limit": 2 })}</div></div></section><section class="section drawers-section" aria-labelledby="drawers-heading"><div class="container"><header class="section-head section-head--split"><div><p class="eyebrow">THREE DRAWERS</p><h2 id="drawers-heading">三个抽屉</h2></div><p class="section-head__note">生活、学习、工作，各自收好，也彼此相通。</p></header><div class="drawers">${CATEGORY_KEYS.map((key) => {
		const category = CATEGORIES[key];
		return renderTemplate`<a${addAttribute(["drawer", `cat-${key}`], "class:list")}${addAttribute(href(`/categories/${key}/`), "href")}><span class="drawer__top"><span class="drawer__index">${category.index}</span><span class="drawer__latin">${category.latin}</span></span><span class="drawer__label">${category.label}</span><span class="drawer__line">${category.tagline}</span><span class="drawer__foot"><span>${counts[key]} 篇手记</span>${renderComponent($$result, "Arrow", $$Arrow, {})}</span></a>`;
	})}</div></div></section><section class="pause" aria-label="写给自己的话"><div class="container pause__inner"><p class="eyebrow pause__eyebrow">A NOTE TO MYSELF</p><p class="pause__quote"><span class="pause__line">记录不是为了证明什么，</span><span class="pause__line">只是不想让生活<span class="pause__tail">悄无声息地过去。</span></span></p><p class="pause__byline">—— 写给${SITE.name}的第一页</p></div></section>` })}`;
}, "/src/pages/index.astro", void 0);
var $$file = "E:/DSH-Projects/WebBlog/src/pages/index.astro";
var $$url = "/yubai/";
// \0virtual:astro:page:src/pages/index@_@astro
var page = () => pages_exports;
export { page };
