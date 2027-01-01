// Recherche, filtres et demande WhatsApp. Sans dépendance.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const KEY = 'yass-demande';

export const fold = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0652]/g, '')
  .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
  .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const compact = (s) => fold(s).replace(/[^a-z0-9]/g, '');

// Une référence peut être tapée avec espaces, points ou tirets ; les mots doivent tous être présents.
export function matches(query, words, codes) {
  const q = fold(query).trim();
  if (!q) return true;
  const c = compact(q);
  if (c.length >= 4 && /\d/.test(c) && codes.split(' ').some((x) => x.includes(c))) return true;
  return q.split(/[\s,،]+/).filter(Boolean).every((w) => {
    const bare = w.replace(/^ال(?=.{2})/, '').replace(/(?<=[a-z]{3})s$/, '');
    // Un mot d'une ou deux lettres (« MB ») doit commencer un mot, pas se trouver au milieu.
    return (bare.length < 3 ? ` ${words}`.includes(` ${bare}`) : words.includes(bare)) || (compact(w).length >= 4 && codes.split(' ').some((x) => x.includes(compact(w))));
  });
}

export const waLink = (number, msg) => `https://wa.me/${number || ''}?text=${encodeURIComponent(msg)}`;

function load() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(v) ? v.filter((x) => x && x.ref && x.name) : [];
  } catch { return []; }
}

export function init() {
  const body = document.body, L = document.documentElement.lang, t = JSON.parse($('#t').textContent);
  let list = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* navigation privée */ } draw(); };
  const line = (x) => `- ${x.qty} × ${x.name.cat}\n  ${x.name[L]}${x.side ? ` (${t.side[x.side]})` : ''}\n  ${x.series ? `${x.series} | ` : ''}${x.ref} | OEM ${x.oem}`;
  const message = (items) => `${t.msgHead}\n${items.map(line).join('\n')}\n\n${t.msgFoot}`;

  function draw() {
    $$('.count').forEach((e) => { e.textContent = list.reduce((n, x) => n + x.qty, 0); });
    $('#empty').hidden = list.length > 0;
    $('#send').hidden = !list.length;
    $('#send').href = waLink(t.whatsapp, message(list));
    $('#lines').replaceChildren(...list.map((x) => {
      const li = document.createElement('li'), d = document.createElement('div'), h = document.createElement('h3'), p = document.createElement('p'), q = document.createElement('input'), b = document.createElement('button');
      h.textContent = x.name.cat; h.dir = 'ltr';
      p.append(x.name[L] + (x.side ? `, ${t.side[x.side]}` : ''), document.createElement('br'));
      const ref = document.createElement('bdi'); ref.textContent = `${x.series ? `${x.series} · ` : ''}${x.ref} · OEM ${x.oem}`; p.append(ref);
      Object.assign(q, { type: 'number', min: 1, max: 999, value: x.qty, inputMode: 'numeric' });
      q.setAttribute('aria-label', `${t.qty}, ${x.name[L]}`);
      q.onchange = () => { x.qty = Math.min(999, Math.max(1, Math.floor(+q.value) || 1)); save(); };
      b.type = 'button'; b.textContent = t.remove; b.setAttribute('aria-label', `${t.remove}, ${x.name[L]}`);
      b.onclick = () => { list = list.filter((y) => y !== x); save(); $('#close').focus(); };
      d.append(h, p); li.append(d, q, b); return li;
    }));
  }
  draw();

  $('#open').onclick = () => $('#list').showModal();
  $('#close').onclick = () => $('#list').close();
  $('#list').onclick = (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); };

  $$('[data-item]').forEach((b) => {
    const item = JSON.parse(b.dataset.item);
    if (b.tagName === 'A') { b.href = waLink(t.whatsapp, message([{ ...item, qty: 1 }])); return; }
    b.onclick = () => {
      const old = list.find((x) => x.ref === item.ref);
      if (old) old.qty = Math.min(999, old.qty + 1); else list.push({ ...item, qty: 1 });
      save();
      b.textContent = t.added; $('#live').textContent = `${t.added} : ${item.name[L]}`;
      setTimeout(() => { b.textContent = t.add; }, 1600);
    };
  });

  const form = $('.filters');
  if (!form) return;
  const { q, modele, piece } = form.elements, cards = $$('.card');
  const params = new URLSearchParams(location.search);
  if (params.has('q')) q.value = params.get('q');
  for (const s of [modele, piece]) if ([...s.options].some((o) => o.value === params.get(s.name))) s.value = params.get(s.name);

  function filter(push) {
    let n = 0;
    for (const c of cards) {
      const ok = (!modele.value || c.dataset.series === modele.value || c.dataset.make === modele.value) && (!piece.value || c.dataset.type === piece.value) && matches(q.value, c.dataset.words, c.dataset.codes);
      c.hidden = !ok; n += ok;
    }
    $('#n').textContent = (n < 2 ? t.result1 : t.results).replace('{n}', n);
    $('.none').hidden = n > 0;
    $('#reset').hidden = !(q.value || modele.value || piece.value);
    $('#ask').href = waLink(t.whatsapp, t.askMsg + [piece.value && piece.selectedOptions[0].text, modele.value && modele.selectedOptions[0].text, q.value.trim()].filter(Boolean).join(' '));
    if (push) {
      const u = new URLSearchParams();
      for (const e of [q, modele, piece]) if (e.value.trim() || e !== q) u.set(e.name, e.value.trim());
      try { history.replaceState(null, '', `?${u}`); } catch { /* aperçu isolé */ }
      // Le changement de langue garde la recherche en cours.
      const a = $('#lang'); a.setAttribute('href', `${a.getAttribute('href').split('?')[0]}?${u}`);
    }
  }
  form.oninput = () => filter(true);
  form.onsubmit = (e) => { e.preventDefault(); q.blur(); };
  $('#reset').onclick = () => { q.value = modele.value = piece.value = ''; filter(true); q.focus(); };
  filter(params.size > 0);
}
if (typeof document !== 'undefined') init();
