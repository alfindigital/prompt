// Post-build gate: raw HTML (no JavaScript) must carry real content and SEO tags.
import fs from "node:fs";

const ORIGIN = "https://promptly-alfindigital.pages.dev";
const dist = (f) => new URL(`../dist/${f}`, import.meta.url);
const read = (f) => fs.readFileSync(dist(f), "utf8");
const exists = (f) => fs.existsSync(dist(f));
const words = (h) =>
  h.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
const fails = [];
const must = (ok, msg) => { if (!ok) fails.push(msg); };

const home = read("index.html");
must(words(home) >= 200, `index.html: under 200 words (${words(home)})`);
must(/<html lang="en"/.test(home), "index.html: lang");
must(/<title>[^<]{10,}<\/title>/.test(home), "index.html: <title>");
must(/<meta name="description" content="[^"]{40,}"/.test(home), "index.html: meta description");
must(home.includes(`<link rel="canonical" href="${ORIGIN}/"`), "index.html: canonical");
must(home.includes('property="og:title"') && home.includes(`property="og:url" content="${ORIGIN}/"`), "index.html: og tags");
must(home.includes('name="twitter:card"') && home.includes('name="twitter:image"'), "index.html: twitter tags");
must(home.includes('"@type":"WebApplication"') && home.includes('"@type":"FAQPage"'), "index.html: JSON-LD");

// FAQ in JSON-LD must match the visible FAQ word for word.
const ld = [...home.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
const faq = ld.flatMap((j) => j["@graph"] ?? [j]).find((n) => n["@type"] === "FAQPage");
const visible = home.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ")
  .replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/\s+/g, " ");
for (const q of faq?.mainEntity ?? []) {
  must(visible.includes(q.name) && visible.includes(q.acceptedAnswer.text), `FAQ not visible word for word: ${q.name}`);
}
must((faq?.mainEntity ?? []).length >= 4, "FAQ needs at least 4 questions");

// Local files that must exist.
for (const f of ["404.html", "sitemap.xml", "robots.txt", "llms.txt", "sw.js", "manifest.json", "og-image.png", "_headers"]) must(exists(f), `${f} missing`);
const html404 = exists("404.html") ? read("404.html") : "";
must(html404.includes("noindex"), "404.html: noindex");

// Fonts and images: self-hosted only, referenced files must exist.
const assets = exists("_astro") ? fs.readdirSync(dist("_astro")).filter((f) => f.endsWith(".css")).map((f) => `_astro/${f}`) : [];
for (const f of ["index.html", "404.html", ...assets].filter(exists)) {
  const t = read(f);
  must(!/fonts\.(googleapis|gstatic)\.com/.test(t), `${f}: Google Fonts URL`);
  for (const [, font] of t.matchAll(/\/(fonts\/[\w.-]+\.woff2)/g)) must(exists(font), `${f}: ${font} missing`);
}
for (const [, img] of home.matchAll(/(?:og|twitter):image" content="([^"]+)"/g)) {
  must(img.startsWith(`${ORIGIN}/`) && exists(img.slice(ORIGIN.length + 1)), `image not local or missing: ${img}`);
}
must(!/r2\.dev|lovable/i.test(home), "index.html: leftover remote image or lovable");

// Service worker: cache name present, precache list points at real files.
const sw = read("sw.js");
const core = (sw.match(/const CORE = \[([^\]]*)\]/) ?? [, ""])[1].match(/"([^"]+)"/g) ?? [];
for (const q of core.map((s) => s.slice(1, -1))) must(q === "/" ? exists("index.html") : exists(q.slice(1)), `sw.js CORE: ${q} missing`);

if (fails.length) { console.error("CHECK-BUILD FAILED:\n- " + fails.join("\n- ")); process.exit(1); }
console.log(`check-build OK (raw words: / ${words(home)})`);
