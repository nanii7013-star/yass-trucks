// Génère le site statique dans dist/ : node build.mjs
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { makes, series, types } from './src/taxonomy.mjs';
import { text } from './src/text.mjs';
import { icon, truckFront, truckSide } from './src/art.mjs';
import { fold, waLink } from './src/site.js';

const root = import.meta.dirname, out = join(root, 'dist');
const json = (f) => JSON.parse(readFileSync(join(root, 'data', f), 'utf8'));
const config = json('config.json'), products = json('products.json');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const seriesOf = (name) => series.find((s) => s.name === name), typeOf = (id) => types.find((x) => x.id === id);
const wa = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3.5 20.5l1.3-4.6A8.7 8.7 0 1 1 8.200 19.300z"/><path d="M8.500 8c0 4 3.500 7.500 7.500 7.500v-2.300l-2.300-.8-1 1a6 6 0 0 1-2.600-2.600l1-1L10.300 8z" fill="currentColor" stroke="none"/></svg>';

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'assets'), { recursive: true });
cpSync(join(root, 'assets'), join(out, 'assets'), { recursive: true });
for (const f of ['site.css', 'site.js']) cpSync(join(root, 'src', f), join(out, 'assets', f));

const item = (p) => esc(JSON.stringify({ ref: p.ref, oem: p.oem[0], series: `${seriesOf(p.series).make} ${p.series}`, side: p.side, name: p.name }));

function page(lang, path, title, desc, main) {
  const t = text[lang], here = lang === 'ar' ? `ar/${path}` : path;
  const up = '../'.repeat(here.split('/').length - 1) || './';
  const base = up + (lang === 'ar' ? 'ar/' : ''), other = up + (t.other === 'ar' ? 'ar/' : '') + path;
  const client = { whatsapp: config.whatsapp, side: t.side, qty: t.qty, remove: t.remove, add: t.add, added: t.added, results: t.results, result1: t.result1, askMsg: t.askMsg, msgHead: t.msgHead, msgFoot: t.msgFoot };
  const html = `<!DOCTYPE html>
<html lang="${lang}" dir="${t.dir}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} | YASS TRUCKS</title>
<meta name="description" content="${esc(desc)}">${config.draft ? '\n<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#fef102">${config.baseUrl ? ['fr', 'ar'].map((l) => `\n<link rel="alternate" hreflang="${l}" href="${config.baseUrl}/${l === 'ar' ? 'ar/' : ''}${path}">`).join('') : ''}
<link rel="icon" href="${up}assets/logo.jpeg"><link rel="stylesheet" href="${up}assets/site.css">
</head>
<body>
<a class="skip" href="#main">${t.nav.skip}</a>
${config.draft ? `<p class="draft">${t.draft}</p>` : ''}
<header class="top"><div class="wrap">
<a class="logo" href="${base}index.html"><img src="${up}assets/logo.jpeg" alt="YASS TRUCKS" width="1069" height="893"></a>
<a class="hide" href="${base}catalogue/index.html">${t.nav.catalogue}</a><a class="hide" href="${base}index.html#commander">${t.nav.order}</a>
<a id="lang" href="${other}index.html" lang="${t.other}" hreflang="${t.other}">${t.otherName}</a>
<button id="open" type="button">${t.list} <span class="count">0</span></button>
</div></header>
<main id="main">${main(base, t)}</main>
<footer><div class="wrap"><p><b>YASS TRUCKS</b><br>${t.footer}</p><p>${config.whatsapp ? `WhatsApp <bdi>+${esc(config.whatsapp)}</bdi>` : t.waTodo}<br>${config.address ? esc(config.address[lang]) : t.addrTodo}</p><p>${t.oemNote}</p></div></footer>
<dialog id="list" aria-labelledby="lt"><header><h2 id="lt">${t.list}</h2><button class="alt" id="close" type="button">${t.close}</button></header>
<p id="empty">${t.listEmpty}</p><ul id="lines"></ul><a class="btn" id="send" href="#" rel="noopener" target="_blank" hidden>${wa}${t.send}</a></dialog>
<p id="live" class="skip" role="status"></p>
<script id="t" type="application/json">${JSON.stringify(client).replace(/</g, '\\u003c')}</script>
<script type="module" src="${up}assets/site.js"></script>
</body></html>
`;
  const file = join(out, here, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

// La photo porte le nom de la référence ; sans photo, le pictogramme du type la remplace.
const hasPhoto = (p) => existsSync(join(root, 'assets/pieces', `${p.ref.toLowerCase()}.webp`));
const picture = (p, base, lang) => (hasPhoto(p) ? `<img src="${base}${lang === 'ar' ? '../' : ''}assets/pieces/${p.ref.toLowerCase()}.webp" alt="${esc(p.name[lang])}" loading="lazy">` : icon(p.type));

function card(p, lang, base) {
  const t = text[lang], ty = typeOf(p.type);
  // « TG-X » se cherche aussi « tgx », et « FH/FM VERSION 4 » aussi « fh4 ».
  const s = p.series.toLowerCase(), version = s.match(/^fh\/fm version (\d)/);
  const alias = s.split(/[\s/,()&]+/).map((x) => x.replace('-', '')).join(' ') + (version ? ` fh${version[1]} fm${version[1]}` : '');
  const words = fold([seriesOf(p.series).make, s, alias, p.name.cat, p.name.fr, p.name.ar, ty.fr, ty.ar, ty.words, ...(p.side ? [text.fr.side[p.side], text.ar.side[p.side]] : [])].join(' '));
  const codes = [p.ref, ...p.oem].map((c) => c.toLowerCase().replace(/[^a-z0-9]/g, '')).join(' ');
  return `<li class="card" data-series="${seriesOf(p.series).id}" data-make="${seriesOf(p.series).make.toLowerCase()}" data-type="${p.type}" data-words="${esc(words)}" data-codes="${codes}"><div class="pic">${picture(p, base, lang)}</div><div class="in">
<p><b><bdi>${seriesOf(p.series).make} · ${esc(p.series)}</bdi></b></p><h3 dir="ltr"><a href="${base}produit/${p.ref.toLowerCase()}/index.html">${esc(p.name.cat)}</a></h3>
<p>${esc(p.name[lang])}${p.side ? `<br>${t.side[p.side]}` : ''}</p><p class="num"><bdi>OEM ${esc(p.oem[0])}</bdi><br><bdi class="ref">${p.ref}</bdi></p>
<button type="button" class="alt" data-item="${item(p)}">${t.add}</button></div></li>`;
}

function catalogue(lang, path, title, pre = {}) {
  const options = (all, sel, label, none) => `<option value="">${none}</option>` + all.map((x) => `<option value="${x.id}"${x.id === sel ? ' selected' : ''}>${esc(label(x))}</option>`).join('');
  page(lang, path, title, text[lang].homeMeta, (base, t) => `<div class="wrap cat"><h1>${esc(title)}</h1>
<form class="filters" role="search"><label>${t.searchLabel}<input name="q" type="search" autocomplete="off" placeholder="${t.searchPh}"></label>
<label>${t.series}<select name="modele"><option value="">${t.all}</option>${Object.keys(makes).map((m) => `<optgroup label="${m}">${[{ id: m.toLowerCase(), name: t.allOf(m) }, ...series.filter((s) => s.make === m)].map((s) => `<option value="${s.id}"${s.id === pre.series ? ' selected' : ''}>${esc(s.name)}</option>`).join('')}</optgroup>`).join('')}</select></label>
<label>${t.type}<select name="piece">${options(types, pre.type, (x) => x[lang], t.allF)}</select></label></form>
<div class="status"><p id="n" role="status"></p><button type="button" class="alt" id="reset" hidden>${t.reset}</button></div>
<div class="none" hidden><h2>${t.none}</h2><p>${t.noneSub}</p><a class="btn" id="ask" href="#" target="_blank" rel="noopener">${wa}${t.askBtn}</a></div>
<ul class="grid">${products.map((p) => card(p, lang, base)).join('\n')}</ul></div>`);
}

for (const lang of ['fr', 'ar']) {
  const n = (k, v) => products.filter((p) => p[k] === v).length;
  page(lang, '', text[lang].homeTitle, text[lang].homeMeta, (base, t) => {
    const href = (id) => `${base}piece/${id}/index.html`, name = (id) => (typeOf(id).short ?? typeOf(id))[lang];
    return `<div class="hero"><div class="wrap"><div class="intro"><div><h1>${t.hero}</h1><p>${t.heroSub}</p></div>
<form class="find" role="search" action="${base}catalogue/index.html"><label for="q">${t.searchLabel}</label><div><input id="q" name="q" type="search" autocomplete="off" placeholder="${t.searchPh}"><button>${t.search}</button></div></form></div>
<div class="trucks">${truckFront(href, name)}${truckSide(href, name)}</div></div></div>
<section><div class="wrap"><h2>${t.bySeries}</h2><div class="makes">${Object.keys(makes).map((m) => `<div><h3><a href="${base}modele/${m.toLowerCase()}/index.html">${m}</a></h3><ul class="series">${series.filter((s) => s.make === m).map((s) => `<li><a href="${base}modele/${s.id}/index.html"><bdi>${esc(s.name)}</bdi><small>${t.pieces(n('series', s.name))}</small></a></li>`).join('')}</ul></div>`).join('')}</div></div></section>
<section class="types"><div class="wrap"><h2>${t.byType}</h2><ul>${types.map((x) => `<li><a href="${href(x.id)}">${icon(x.id)}<h3>${x[lang]}</h3><small>${n('type', x.id) ? t.pieces(n('type', x.id)) : t.onRequest}</small></a></li>`).join('')}</ul></div></section>
<section class="how" id="commander"><div class="wrap"><h2>${t.howTitle}</h2><ol>${t.how.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol><p>${t.howNote}</p></div></section>
<section class="noref"><div class="wrap"><div><h2>${t.noRefTitle}</h2><p>${t.noRef}</p></div><a class="btn" target="_blank" rel="noopener" href="${esc(waLink(config.whatsapp, t.noRefMsg))}">${wa}${t.noRefBtn}</a></div></section>`;
  });
  catalogue(lang, 'catalogue/', text[lang].catalogue);
  for (const m of Object.keys(makes)) catalogue(lang, `modele/${m.toLowerCase()}/`, text[lang].seriesTitle(m), { series: m.toLowerCase() });
  for (const s of series) catalogue(lang, `modele/${s.id}/`, text[lang].seriesTitle(`${s.make} ${s.name}`), { series: s.id });
  for (const x of types) catalogue(lang, `piece/${x.id}/`, text[lang].typeTitle(x[lang]), { type: x.id });
  for (const p of products) {
    const ty = typeOf(p.type);
    page(lang, `produit/${p.ref.toLowerCase()}/`, `${p.name.cat} ${seriesOf(p.series).make} ${p.series}`, `${p.name[lang]}, ${seriesOf(p.series).make} ${p.series}. OEM ${p.oem.join(', ')}.`, (base, t) => {
      const near = products.filter((x) => x !== p && x.series === p.series).slice(0, 4);
      const row = (k, v) => (v ? `<dt>${k}</dt><dd>${v}</dd>` : '');
      return `<div class="wrap"><nav class="crumb"><a href="${base}catalogue/index.html">${t.catalogue}</a> / <a href="${base}piece/${ty.id}/index.html">${ty[lang]}</a></nav>
<div class="item"><div class="pic">${picture(p, base, lang)}<p>${hasPhoto(p) ? t.photo : t.drawing}</p></div><div><h1 dir="ltr">${esc(p.name.cat)}</h1><p class="tr">${esc(p.name[lang])}</p>
<dl>${row(t.series, `<a href="${base}modele/${seriesOf(p.series).id}/index.html"><bdi>${seriesOf(p.series).make} · ${esc(p.series)}</bdi></a>`)}${row(t.ref, `<bdi>${p.ref}</bdi>`)}${row(t.sideLabel, p.side && t.side[p.side])}${row(t.oem, `<span class="oems">${p.oem.map((o) => `<bdi>${esc(o)}</bdi>`).join('')}</span>`)}</dl>
<p class="price">${t.price}</p><div class="acts"><a class="btn" href="#" target="_blank" rel="noopener" data-item="${item(p)}">${wa}${t.orderNow}</a><button type="button" class="alt" data-item="${item(p)}">${t.add}</button></div>
<p class="note">${t.checkFit}</p></div></div></div>
${near.length ? `<section class="types"><div class="wrap"><h2>${t.related} <bdi>${esc(p.series)}</bdi></h2><div class="grid" role="list">${near.map((x) => card(x, lang, base).replace(/^<li/, '<div role="listitem"').replace(/li>$/, 'div>')).join('')}</div></div></section>` : ''}`;
    });
  }
}
console.log(`dist/ : ${2 * (2 + Object.keys(makes).length + series.length + types.length + products.length)} pages, ${products.length} pièces`);
