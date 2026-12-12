# Marée

**Marée** est une application interactive de révision pour le chapitre d'histoire de seconde :
« La Méditerranée médiévale : espaces d'échanges et de conflits entre trois civilisations ».

Application publiée : https://maree-revision.vercel.app/

## Fonctionnalités

- Tableau de bord de progression
- Cours structuré en trois parties
- Fiches de révision et définitions
- 48 flashcards
- 75 questions variées avec corrections
- Chronologie historique interactive
- Carte des lieux médiévaux
- Modes libre, examen, adaptatif, diagnostic et sprint
- Statistiques, historique des sessions et maîtrise par thème
- Progression sauvegardée dans le navigateur
- Thèmes clair et sombre
- Interface responsive
- Mode PWA installable et secours hors ligne
- Pages confidentialité, cookies et mentions légales

## Identité

- Nom officiel : **Marée**
- Signature : **Made by Sylvain Lecoeuvre**
- Logo vectoriel : `public/maree-logo.svg`
- Favicon : `public/favicon.svg`
- Icônes PWA : `public/icon-192.png`, `public/icon-512.png`, `public/maskable-icon-512.png`
- Partage : `public/og.jpg`

## Développement

Prérequis : Node.js 22.

```sh
npm install
npm run dev
```

L'application locale doit être accessible sur le port 8080.

## Vérifications

```sh
npm test
npm run typecheck
npm run lint
npm run build
npm run preview:restart
```

Le build de production utilise le preset Vercel.

## Architecture

- `src/routes/index.tsx` : application interactive, navigation et progression
- `src/lib/history-content.ts` : cours, fiches, cartes, questions et chronologie
- `src/routes/__root.tsx` : document HTML, métadonnées et shell
- `src/routes/confidentialite.tsx` : politique de confidentialité
- `src/routes/cookies.tsx` : stockage local et cookies
- `src/routes/mentions-legales.tsx` : informations éditoriales à compléter
- `public/manifest.webmanifest` : identité PWA
- `public/sw.js` : mise en cache limitée des ressources statiques
- `public/offline.html` : secours hors ligne
- `public/sitemap.xml` et `public/robots.txt` : référencement

## Confidentialité

Marée sauvegarde sa progression dans le localStorage du navigateur. Elle n'utilise pas de traceur publicitaire
ni d'outil d'analyse. Vous pouvez supprimer ces données depuis les réglages de stockage du navigateur.

Certaines informations juridiques obligatoires restent à compléter :

- adresse postale de l'éditeur ;
- adresse de contact ;
- téléphone, si nécessaire ;
- forme juridique applicable.
