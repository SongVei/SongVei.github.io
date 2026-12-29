// src/lib/site.ts
var SITE = {
	name: "余白",
	latin: "YUBAI",
	tagline: "给日常留一点余白。",
	description: "余白是 SongVei 的个人手记，记录生活、学习与工作中值得留下的片刻。",
	author: "SongVei",
	github: "https://github.com/SongVei",
	legacy: "https://songvei.github.io/",
	since: 2026
};
var SITE_URL = "https://songvei.github.io";
var base = "/yubai/".replace(/\/+$/, "");
/** Build a URL that is safe under any Astro `base` setting. */
function href(path = "/") {
	const clean = path.replace(/^\/+/, "");
	return clean ? `${base}/${clean}` : `${base}/`;
}
function absoluteUrl(path = "/") {
	return new URL(href(path), `${SITE_URL}/`).href;
}
var CATEGORIES = {
	life: {
		label: "生活",
		latin: "LIFE",
		index: "01",
		tagline: "把日子过成自己的。",
		description: "关于日常、感受，以及那些值得被记住的小事。"
	},
	study: {
		label: "学习",
		latin: "STUDY",
		index: "02",
		tagline: "把知道的，慢慢变成自己的。",
		description: "读书、技能与持续理解世界的过程。"
	},
	work: {
		label: "工作",
		latin: "WORK",
		index: "03",
		tagline: "认真做事，也认真回看。",
		description: "实践、方法，以及事情做完之后的思考。"
	}
};
var CATEGORY_KEYS = Object.keys(CATEGORIES);
var NAV = [
	{
		label: "手记",
		href: href("/notes/"),
		section: "notes"
	},
	{
		label: "片刻",
		href: href("/moments/"),
		section: "moments"
	},
	{
		label: "关于",
		href: href("/about/"),
		section: "about"
	}
];
export { SITE_URL as a, SITE as i, CATEGORY_KEYS as n, absoluteUrl as o, NAV as r, href as s, CATEGORIES as t };
