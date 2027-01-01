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
