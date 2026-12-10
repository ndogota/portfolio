# Nicolae Dogotaru · portfolio

Portfolio personnel en français, construit avec Next.js et exporté en site statique.

## Développement

```bash
npm install
npm run dev
```

## Vérification

```bash
npm run lint
npm run build
```

Le build produit un site statique dans `out/`. Le fichier `public/CNAME` conserve le domaine personnalisé pour GitHub Pages.

## Contenu et direction visuelle

- Les textes des réalisations et du parcours sont dans `lib/content.ts`.
- La page est dans `app/page.tsx` et la feuille de style dans `app/globals.css`.
- `app/icon.svg` reprend le monogramme et les couleurs du site pour le favicon.
- `public/opengraph-image.svg` est la source de l’image de partage, disponible en PNG dans `app/opengraph-image.png`.
- `public/linkedin-banner.svg` est la source de la bannière LinkedIn, disponible en PNG dans le même dossier.
