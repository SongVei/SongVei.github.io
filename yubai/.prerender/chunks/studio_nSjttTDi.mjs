import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { S as addAttribute, _ as renderTemplate, l as renderComponent, v as maybeRenderHead } from "./server_BADjTp-l.mjs";
import { t as createComponent } from "./astro-component_hZAshxP8.mjs";
import { n as $$Arrow, r as renderScript, t as $$BaseLayout } from "./BaseLayout_6A9YE9-U.mjs";
import { t as MOMENTS } from "./moments_DKbZUqH-.mjs";
import { s as href } from "./site_D5CgPGji.mjs";
// src/pages/studio.astro
var studio_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Studio,
	file: () => $$file,
	url: () => $$url
});
var $$Studio = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": "手记台",
		"description": "写一条片刻：没有服务器，没有追踪，发布到余白。",
		"section": "moments",
		"noindex": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<header class="page-head container studio-head"><p class="eyebrow">STUDIO <span aria-hidden="true">/</span> MOMENTS</p><div class="page-head__row"><h1>此刻，<br>写一点。</h1><p class="page-head__lead">不用成篇，也不用完整。一个念头、一句话，都可以先放在这里。</p></div></header><section class="container studio"><div class="composer" data-composer><div class="composer__top"><label class="composer__label" for="thought-input">一条小想法</label><span class="composer__status" data-draft-status role="status">草稿自动保存在此浏览器</span></div><textarea class="composer__input" id="thought-input" data-thought-input rows="9"${addAttribute(MOMENTS.maxLength, "maxlength")}${addAttribute("此刻在想什么？\n一小段话就可以。", "placeholder")} aria-describedby="composer-count composer-note"></textarea><div class="composer__bottom"><div class="composer__tools"><button class="composer__clear" type="button" data-clear-draft>清空</button><span class="composer__count" id="composer-count"><span data-count>0</span> / ${MOMENTS.maxLength}</span></div><a class="button composer__publish is-disabled" data-publish${addAttribute(MOMENTS.newIssueUrl, "href")} target="_blank" rel="noopener" aria-disabled="true"><span>发布到「片刻」</span>${renderComponent($$result, "Arrow", $$Arrow, { "class": "button__arrow" })}</a></div><p class="composer__note" id="composer-note">点击发布后会打开 GitHub 的确认页，确认提交即可。提交后稍等片刻，回到<a${addAttribute(href("/moments/"), "href")}>「片刻」</a>刷新就能看到。</p></div><aside class="studio__aside"><div class="studio__preview"><p class="eyebrow">IT WILL LOOK LIKE</p><article class="moment moment--preview" aria-label="片刻预览"><span class="moment__index" aria-hidden="true">01</span><div class="moment__content"><div class="moment__meta"><span class="moment__source">此刻</span><span class="moment__label">片刻</span></div><p class="moment__text" data-preview>写下的字，会在这里先亮一下。</p></div></article></div><div class="studio__how"><p class="eyebrow">HOW IT WORKS</p><ol class="studio__steps"><li><span>01</span><p>在这里写下想法，草稿会自动保存在这个浏览器里。</p></li><li><span>02</span><p>点击发布，在打开的 GitHub 页面确认提交。</p></li><li><span>03</span><p>稍等片刻，再回到「片刻」刷新，就能看到它。</p></li></ol><p class="studio__small">只有 SongVei 发布的内容会出现在站内；标题开头请保留「片刻｜」。之后想修改或删除，直接在 GitHub Issues 里操作即可。</p><a class="quiet-link studio__manage"${addAttribute(MOMENTS.issuesUrl, "href")} target="_blank" rel="noopener">管理已发布的片刻</a></div></aside></section><noscript><p class="container studio__noscript">手记台需要 JavaScript 才能生成发布链接和保存草稿；也可以直接去<a${addAttribute(MOMENTS.issuesUrl, "href")}>GitHub Issues</a> 写一条。</p></noscript>` })}${renderScript($$result, "/src/pages/studio.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/pages/studio.astro", void 0);
var $$file = "E:/DSH-Projects/WebBlog/src/pages/studio.astro";
var $$url = "/yubai/studio/";
// \0virtual:astro:page:src/pages/studio@_@astro
var page = () => studio_exports;
export { page };
