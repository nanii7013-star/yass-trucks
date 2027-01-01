// Types de pièces. Uniquement des pièces extérieures.
// `words` : synonymes (français, arabe, darija) ajoutés à la recherche.
export const types = [
  { id: 'phares', fr: 'Phares', ar: 'الفوانيس الأمامية', short: { fr: 'Phares', ar: 'الفوانيس' }, words: 'phare optique projecteur feu avant headlamp ضو الضو بولة فار مصباح' },
  { id: 'feux-arriere', fr: 'Feux arrière', ar: 'الفوانيس الخلفية', short: { fr: 'Feux arrière', ar: 'الخلفية' }, words: 'stop feu arriere tail lamp ضو اللور ستوب مصباح' },
  { id: 'retroviseurs', fr: 'Rétroviseurs', ar: 'المرايا', words: 'retro miroir coque glace mirror مراية مرايا ريتروفيزور' },
  { id: 'portes', fr: 'Portes', ar: 'الأبواب', words: 'portiere door باب الباب بورت' },
  { id: 'pare-chocs', fr: 'Pare-chocs', ar: 'واقيات الصدمات', short: { fr: 'Pare-chocs', ar: 'الواقي' }, words: 'parechoc bumper باراشوك بارشوك باشوك' },
  { id: 'pare-brise', fr: 'Pare-brise et vitres', ar: 'الزجاج الأمامي والنوافذ', short: { fr: 'Pare-brise', ar: 'الزجاج' }, words: 'parebrise vitre glace windshield جاج الجاج زاج باربريز' },
  { id: 'calandres', fr: 'Calandres', ar: 'الشبكات الأمامية', short: { fr: 'Calandres', ar: 'الشبكة' }, words: 'grille facade كالوندر كالاندر شبكة' },
  { id: 'marchepieds', fr: 'Marchepieds', ar: 'درجات الصعود', words: 'marche pied step درجة مارش' },
  { id: 'ailes', fr: 'Ailes et garde-boue', ar: 'الرفارف', short: { fr: 'Ailes', ar: 'الرفارف' }, words: 'aile gardeboue fender mudguard جناح كاربو رفرف' },
  { id: 'pare-soleil', fr: 'Pare-soleil', ar: 'واقيات الشمس', short: { fr: 'Pare-soleil', ar: 'الشمسية' }, words: 'visiere sunvisor شمسية باروصولاي' },
];

// Titres imprimés en haut des pages du catalogue, groupés par marque. Les marques restent en abrégé.
export const makes = {
  VO: ['FH/FM VERSION 1', 'FH/FM VERSION 2', 'FH/FM VERSION 3', 'FH/FM VERSION 4'],
  SC: ['SC113(R&P)SERIES', 'SC114(R&P)SERIES', 'SC420(R&P)SERIES', 'SC P/R SERIES 6'],
  MB: ['ACTROS MEGA MP1', 'ACTROS MP3'],
  MN: ['F2000', 'TGAXXL/LX CAB', 'TG-X/TG-S', 'TGX 2020 EURO 6'],
  DF: ['XF95 1ST, XF95 2ND, XF105', 'XF106'],
  RN: ['PREMIUM1', 'PREMIUM2 PREMIUM3'],
  IV: ['EUROCARGO', 'STRALIS'],
};
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const series = Object.entries(makes).flatMap(([make, names]) => names.map((name) => ({ id: slug(name), name, make })));
