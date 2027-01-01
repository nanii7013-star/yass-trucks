// Dessins maison : un pictogramme par type de pièce et un camion européen à cabine avancée.
const p = {
  phares: '<path class="w" d="M16 22h74l14 14v22l-10 8H22l-8-8V26z"/><circle class="y" cx="42" cy="43" r="14"/><circle class="w" cx="74" cy="43" r="11"/><circle cx="42" cy="43" r="5" class="k"/><path d="M94 30v28"/>',
  'feux-arriere': '<rect class="w" x="10" y="26" width="100" height="30" rx="4"/><path class="y" d="M12 28h28v26H12z"/><path class="k" d="M40 28h34v26H40z"/><path d="M92 28v26M30 56v10h12V56M78 56v10h12V56"/>',
  retroviseurs: '<path d="M84 12h20v8H92v44h12v8H84" /><rect class="k" x="28" y="10" width="50" height="62" rx="9"/><rect class="w" x="34" y="16" width="38" height="30" rx="4"/><rect class="y" x="34" y="50" width="38" height="16" rx="4"/><path d="M78 24h12M78 58h12"/>',
  portes: '<path class="w" d="M34 74V34L46 8h40v66z"/><path class="y" d="M42 38V34l9-18h27v22z"/><path d="M66 50h13M34 44h52"/>',
  'pare-chocs': '<path class="w" d="M8 26h104l-4 30-14 8H26l-14-8z"/><path class="k" d="M42 34h36v12H42z"/><circle class="y" cx="25" cy="44" r="7"/><circle class="y" cx="95" cy="44" r="7"/><path d="M36 56h48"/>',
  'pare-brise': '<path class="w" d="M20 14q40-8 80 0l10 50q-50 10-100 0z"/><path d="M34 52 54 24M48 56 72 22"/><path class="y" d="M20 64q40 6 80 0v5q-40 6-80 0z"/>',
  calandres: '<path class="w" d="M14 14h92l-6 54H20z"/><path class="k" d="M25 30h70l-1 7H26zM27 43h66l-1 7H28zM29 56h62l-1 6H30z"/><path class="y" d="M25 18h70v6H25z"/>',
  marchepieds: '<path class="w" d="M24 8h72l-6 66H30z"/><path class="k" d="M36 18h48v14H37zM38 46h44l-1 14H39z"/><path class="y" d="M33 32h54v6H33zM35 60h50v6H35z"/>',
  ailes: '<path class="w" d="M8 66C10 28 34 10 60 10s50 18 52 56H94C92 42 78 28 60 28S28 42 26 66z"/><circle class="y" cx="60" cy="66" r="9"/><path d="M36 66a24 24 0 0 1 48 0"/>',
  'pare-soleil': '<path class="w" d="M8 30q52-18 104 0l-4 24q-48-14-96 0z"/><path class="y" d="M14 44q46-14 92 0l-1 8q-45-12-90 0z"/><path d="M26 25v-9M94 25v-9"/>',
};
export const icon = (type) => `<svg class="ico" viewBox="0 0 120 82" aria-hidden="true">${p[type]}</svg>`;

const zone = (href, label, shape, line, x, y, end) =>
  `<a class="zone" href="${href}" aria-label="${label}"><g class="part">${shape}</g><path class="lead" d="${line}"/><text x="${x}" y="${y}" class="${end ? 'end' : 'start'}">${label}</text></a>`;

export function truckFront(href, name) {
  const z = (id, ...a) => zone(href(id), name(id), ...a);
  return `<svg class="truck front" viewBox="0 0 600 480" role="group">
<path class="tyre" d="M178 400h50v62h-50zM372 400h50v62h-50z"/>
<path class="cab" d="M182 62q118-26 236 0l16 130v206H166V192z"/>
<path class="line" d="M204 52l8-24h176l8 24" />
${z('pare-brise', '<path class="glass" d="M186 104q114-14 228 0l12 84q-126 14-252 0z"/><path class="line" d="M214 176l32-54M238 180l42-66M196 192l96-12M404 192l-96-12"/>', 'M404 132L462 104', 598, 112, 1)}
${z('pare-soleil', '<path class="dark" d="M180 66q120-26 240 0l4 32q-124-18-248 0z"/>', 'M408 74L462 46', 598, 52, 1)}
${z('calandres', '<path class="body" d="M196 208h208l-8 108H204z"/><path class="dark" d="M212 246h176l-1 12H213zM214 268h172l-1 12H215zM216 290h168l-1 12H217z"/>', 'M392 262L470 262', 598, 270, 1)}
${z('phares', '<path class="lamp" d="M170 322h66l-10 42h-56zM430 322h-66l10 42h56z"/><circle class="bulb" cx="194" cy="343" r="13"/><circle class="bulb" cx="406" cy="343" r="13"/>', 'M172 342L124 332', 2, 338)}
${z('pare-chocs', '<path class="body" d="M160 372h280l-6 60-22 14H188l-22-14z"/><path class="dark" d="M246 388h108v24H246z"/><circle class="bulb" cx="206" cy="408" r="10"/><circle class="bulb" cx="394" cy="408" r="10"/>', 'M434 408L462 408', 598, 416, 1)}
${z('retroviseurs', '<path class="line" d="M176 120h-26M176 196h-26M424 120h26M424 196h26"/><rect class="dark" x="126" y="112" width="34" height="92" rx="9"/><rect class="dark" x="440" y="130" width="34" height="74" rx="9"/><path class="glass" d="M132 120h22v44h-22zM132 170h22v26h-22zM446 138h22v34h-22zM446 178h22v18h-22z"/>', 'M128 180L92 222', 2, 246)}
</svg>`;
}

export function truckSide(href, name) {
  const z = (id, ...a) => zone(href(id), name(id), ...a);
  const wheel = (x) => `<circle class="tyre" cx="${x}" cy="408" r="52"/><circle class="hub" cx="${x}" cy="408" r="25"/><circle class="tyre" cx="${x}" cy="408" r="8"/>`;
  return `<svg class="truck side" viewBox="0 0 640 480" role="group">
<path class="tyre" d="M300 346h296v26H300z"/><path class="dark" d="M402 326h110l16 20H386z"/>
<path class="cab" d="M36 380V210L58 74Q62 40 100 36h206v344z"/>
<path class="line" d="M70 84h236M262 84v290M276 120h18M276 136h18M276 152h18"/>
<rect class="body" x="314" y="356" width="88" height="56" rx="8"/><path class="line" d="M336 356v56M380 356v56"/>
${z('portes', '<path class="body" d="M84 318V204l20-108h146v222z"/><path class="glass" d="M98 200l17-90h121v90z"/><path class="line" d="M206 228h30M136 200v-90"/>', 'M250 150L344 110', 350, 118)}
${z('ailes', '<path class="body" d="M58 408c2-54 34-84 80-84s78 30 80 84h-20c-3-38-26-62-60-62s-57 24-60 62z"/><path class="body" d="M412 400c2-44 32-70 74-70s72 26 74 70h-16c-3-32-25-52-58-52s-55 20-58 52z"/>', 'M486 330L486 262', 440, 248)}
${z('marchepieds', '<path class="body" d="M222 322h62v104h-62z"/><path class="dark" d="M230 332h46v16h-46zM230 364h46v16h-46zM230 396h46v16h-46z"/>', 'M284 336L344 208', 350, 204)}
${wheel(138)}${wheel(486)}
${z('feux-arriere', '<path class="line" d="M594 372v22"/><rect class="body" x="574" y="390" width="40" height="28" rx="3"/><path class="bulb" d="M576 392h14v24h-14z"/><path class="dark" d="M590 392h14v24h-14z"/>', 'M604 388L604 318', 638, 306, 1)}
</svg>`;
}
