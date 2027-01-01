# YASS TRUCKS

Site catalogue de YASS TRUCKS : pièces extérieures pour camions européens, en français et en arabe, avec commande par WhatsApp. Pas de paiement en ligne et pas de pièces mécaniques.

## Lancer le site

Il faut Node 20.11 ou plus récent. Aucune dépendance à installer.

```
npm start      # construit le site et l'ouvre sur http://localhost:8080
npm test       # construit le site et lance les vérifications
npm run build  # construit dist/, à déposer chez n'importe quel hébergeur
```

## Modifier le contenu

| Fichier | Contenu |
| --- | --- |
| `data/config.json` | Numéro WhatsApp, adresse, adresse du site |
| `data/products.json` | Pièces : référence, titre de page du catalogue (`series`), type, côté, nom du catalogue et traductions, numéros OEM |
| `assets/pieces/` | Photos, nommées d'après la référence (`gbp02-r-016.webp`). Sans photo, un dessin du type de pièce s'affiche. |
| `src/text.mjs` | Textes en français et en arabe |
| `src/taxonomy.mjs` | Titres de pages du catalogue, types de pièces et mots acceptés par la recherche |

## À compléter avant la mise en ligne

- `whatsapp` : numéro au format international sans `+` (`2126...`). Tant qu'il est vide, WhatsApp demande à qui envoyer le message.
- `address` : `{ "fr": "...", "ar": "..." }`
- `baseUrl` : adresse du site, par exemple `https://www.exemple.ma`.
- `draft` : passer à `false` pour retirer le bandeau d'essai et autoriser les moteurs de recherche.

## Règles

- Le dépôt est public : aucun prix d'achat, fournisseur, client ni stock.
- Aucun nom ni logo de constructeur de camions, dans les textes comme sur les photos. Les marques apparaissent en abrégé (VO, SC, MB, MN, DF, RN, IV). Les titres de pages du catalogue (`TGX 2020 EURO 6`) sont permis.
- Le logo `assets/logo.jpeg` est le fichier d'origine et ne doit pas être modifié.
