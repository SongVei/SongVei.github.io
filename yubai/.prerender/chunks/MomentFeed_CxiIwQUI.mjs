import { S as addAttribute, _ as renderTemplate, l as renderComponent, v as maybeRenderHead } from "./server_BADjTp-l.mjs";
import { t as createComponent } from "./astro-component_hZAshxP8.mjs";
import { i as createAstro, n as $$Arrow, r as renderScript } from "./BaseLayout_6A9YE9-U.mjs";
import { t as MOMENTS } from "./moments_DKbZUqH-.mjs";
import { s as href } from "./site_D5CgPGji.mjs";
// src/components/MomentFeed.astro
createAstro("https://songvei.github.io");
var $$MomentFeed = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$MomentFeed;
	const { limit = 3, emptyText = "还没有片刻。第一句可以很短。" } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div class="moment-feed" data-moment-feed${addAttribute(limit, "data-limit")}><div class="moment-feed__loading" data-moment-loading hidden role="status"><span class="moment-feed__pulse" aria-hidden="true"></span><span>正在翻找片刻…</span></div><div class="moment-feed__error" data-moment-error hidden><p>片刻暂时没有加载出来。</p><p>可能是数据还在同步，稍后刷新再试，或者<a${addAttribute(MOMENTS.issuesUrl, "href")} target="_blank" rel="noopener">直接去 GitHub 看看</a>。</p></div><div class="moment-feed__empty" data-moment-empty hidden><p class="moment-feed__empty-text">${emptyText}</p><a class="text-link"${addAttribute(href("/studio/"), "href")}>写下第一条${renderComponent($$result, "Arrow", $$Arrow, {})}</a></div><div class="moment-feed__list" data-moment-list hidden></div><p class="moment-feed__stale" data-moment-stale hidden>暂时没有读到最新的片刻，先给你看上次缓存下来的内容。</p><noscript><p class="moment-feed__noscript">片刻通过 GitHub 即时读取，需要启用 JavaScript；也可以直接去<a${addAttribute(MOMENTS.issuesUrl, "href")}>GitHub</a> 查看。</p></noscript></div>${renderScript($$result, "/src/components/MomentFeed.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/MomentFeed.astro", void 0);
export { $$MomentFeed as t };
