import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { S as addAttribute, _ as renderTemplate, l as renderComponent, v as maybeRenderHead } from "./server_BADjTp-l.mjs";
import { t as createComponent } from "./astro-component_hZAshxP8.mjs";
import { n as $$Arrow, t as $$BaseLayout } from "./BaseLayout_6A9YE9-U.mjs";
import { i as SITE, s as href } from "./site_D5CgPGji.mjs";
// src/pages/about.astro
var about_exports = /* @__PURE__ */ __exportAll({
	default: () => $$About,
	file: () => $$file,
	url: () => $$url
});
var $$About = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": "关于",
		"description": "关于余白，以及这个网站为什么存在。",
		"section": "about"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<header class="page-head container about-head"><p class="eyebrow">ABOUT YUBAI</p><h1>给日常，<br>留一点<span class="text-accent">余白</span>。</h1><p class="page-head__lead">一个不追赶更新的个人手记。</p></header><div class="container about"><aside class="about__aside"><div class="about__card"><span class="about__latin">YUBAI</span><span class="about__name">余白</span><span class="about__rule" aria-hidden="true"></span><span class="about__meta">${SITE.author} 的个人手记<br>始于 ${SITE.since} 年冬</span></div></aside><div class="about__content prose"><p class="about__lead">你好，我是 ${SITE.author}。这里记录我的生活、学习与工作。</p><p>我不算一个特别擅长展示自己的人。比起把生活过得像一份漂亮的简历，我更想把它真实地留下来：那些弄明白一点的时刻，做完一件事的踏实，和什么也没发生却依然值得记住的日子。</p><h2>为什么叫「余白」</h2><p>「余白」是纸面上没有被写满的地方。它不是浪费，而是让内容能够呼吸的空间。日子如果被安排得太满，心也会失去落脚的地方。</p><p>所以这里不追求热闹，也不急着给出结论。它只是给日常留出一点位置。</p><h2>这里写什么</h2><ol class="about__chapters"><li><span class="about__chapter-index">01</span><div><strong>生活</strong><p>那些让我停下来多看一眼的片刻，和普通日子里微小的光。</p></div></li><li><span class="about__chapter-index">02</span><div><strong>学习</strong><p>读过的书、学过的东西，以及把知识变成自己语言的过程。</p></div></li><li><span class="about__chapter-index">03</span><div><strong>工作</strong><p>做事的方法、遇到的问题，以及事情完成之后的复盘。</p></div></li></ol><p>不成篇的念头也有自己的位置。我把它们放在<a${addAttribute(href("/moments/"), "href")}>「片刻」</a>里，那里更新得更随意。</p><h2>关于这个网站</h2><p>这里没有评论区，也没有用户追踪。所有文字都是预先生成的静态页面，用 Astro 构建，用 Markdown 写成。你可以把它理解成一本公开的、但只为自己而写的本子。</p><p>2019 年的旧站「如此」仍然留在<a${addAttribute(SITE.legacy, "href")} target="_blank" rel="noopener">原来的地址</a>。这里不是它的搬家，而是从今天开始的一本新册子。</p><div class="about__links"><a class="button"${addAttribute(href("/notes/"), "href")}><span>去读手记</span>${renderComponent($$result, "Arrow", $$Arrow, { "class": "button__arrow" })}</a><a class="quiet-link"${addAttribute(SITE.github, "href")} target="_blank" rel="me noopener">在 GitHub 找到我</a></div></div></div>` })}`;
}, "/src/pages/about.astro", void 0);
var $$file = "E:/DSH-Projects/WebBlog/src/pages/about.astro";
var $$url = "/yubai/about/";
// \0virtual:astro:page:src/pages/about@_@astro
var page = () => about_exports;
export { page };
