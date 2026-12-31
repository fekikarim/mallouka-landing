<div align="center">

<a href="https://mallouka-motors.netlify.app/fr"><img src="public/og/fr.jpg" width="100%" alt="Mallouka Motors : moteurs importés d’Europe, montés dans notre atelier"></a>

# Mallouka Motors

Le site de Mallouka Motors, importateur de moteurs, magasin de pièces et atelier mécanique à Tunis.<br>Une page, trois langues et un message WhatsApp prêt à envoyer.

<a href="README.md">English</a> · <strong>Français</strong> · <a href="README.ar.md">العربية</a>

<p>
  <img alt="Next.js 15.5" src="https://img.shields.io/badge/Next.js-15.5-001c54?style=flat-square&logo=nextdotjs&logoColor=white">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-1550b0?style=flat-square&logo=react&logoColor=white">
  <img alt="TypeScript 5.9" src="https://img.shields.io/badge/TypeScript-5.9-1550b0?style=flat-square&logo=typescript&logoColor=white">
  <img alt="Tailwind CSS 3.4" src="https://img.shields.io/badge/Tailwind%20CSS-3.4-1550b0?style=flat-square&logo=tailwindcss&logoColor=white">
  <img alt="next-intl 3.26" src="https://img.shields.io/badge/next--intl-3.26-1550b0?style=flat-square&logo=googletranslate&logoColor=white">
  <img alt="Netlify live" src="https://img.shields.io/badge/Netlify-live-d5071a?style=flat-square&logo=netlify&logoColor=white">
</p>

<strong><a href="https://mallouka-motors.netlify.app/fr">Voir le site</a></strong>

<sub><a href="#le-projet">Le projet</a> · <a href="#écrans">Écrans</a> · <a href="#fonctionnalités">Fonctionnalités</a> · <a href="#technologies">Technologies</a> · <a href="#démarrage">Démarrage</a> · <a href="#structure-du-projet">Structure du projet</a> · <a href="#modifier-le-contenu">Modifier le contenu</a> · <a href="#système-de-design">Système de design</a> · <a href="#déploiement-et-sécurité">Déploiement et sécurité</a> · <a href="#contact">Contact</a> · <a href="#auteur-et-droits">Auteur et droits</a></sub>

</div>

---

## Le projet

Mallouka Motors importe d’Europe des moteurs, des boîtes de vitesses et des pièces de rechange, les vend dans son magasin et les monte dans son propre atelier. Beaucoup de clients le connaissent encore sous le nom d’**Allo Casse Auto**.

Le site a un seul but : aider un automobiliste à demander la bonne pièce. Le visiteur choisit une marque, décrit sa voiture, et WhatsApp s’ouvre avec le message déjà écrit.

| Année | Nom | Ce qui a changé |
| --- | --- | --- |
| 2003 | Marsa Casse | Les débuts dans les services automobiles, à La Marsa |
| 2012 | Allo Casse Auto | Un nouveau nom et plus de services, pour des clients de toute la Tunisie |
| 2020 | Mallouka Motors | Deux adresses et une offre complète, de la pièce à la pose |

## Écrans

<p align="center">
  <img src="docs/screenshots/fr/home.webp" width="100%" alt="Page d’accueil">
  <br><sub>Page d’accueil</sub>
</p>

<p align="center">
  <img src="docs/screenshots/fr/request.webp" width="100%" alt="Formulaire de demande : 29 marques et un message qui s’écrit au fur et à mesure">
  <br><sub>Formulaire de demande : 29 marques et un message qui s’écrit au fur et à mesure</sub>
</p>

<p align="center">
  <img src="docs/screenshots/fr/phones.webp" width="100%" alt="Sur téléphone : les boutons Appeler et WhatsApp restent à portée de main">
  <br><sub>Sur téléphone : les boutons Appeler et WhatsApp restent à portée de main</sub>
</p>

### Quand quelque chose ne va pas

Une mauvaise adresse, une connexion perdue ou une panne ont chacune leur écran. Chacun montre une pièce de voiture facile à reconnaître, explique ce qui s’est passé et propose une solution.

<table>
  <tr>
    <td width="33%" valign="top">
      <a href="docs/screenshots/fr/404.webp"><img src="docs/screenshots/fr/404.webp" alt="404 : page introuvable"></a>
      <br><strong>404 : page introuvable</strong><br>Le 0 est un disque de frein. Il tourne à la souris, au doigt ou au clavier.
    </td>
    <td width="33%" valign="top">
      <a href="docs/screenshots/fr/offline.webp"><img src="docs/screenshots/fr/offline.webp" alt="Hors ligne"></a>
      <br><strong>Hors ligne</strong><br>Une batterie à plat. Elle se rebranche pendant le test du réseau, puis la page se charge.
    </td>
    <td width="33%" valign="top">
      <a href="docs/screenshots/fr/error.webp"><img src="docs/screenshots/fr/error.webp" alt="Erreur"></a>
      <br><strong>Erreur</strong><br>Un moteur calé. Maintenez le compteur appuyé pour accélérer, ou relancez la page.
    </td>
  </tr>
</table>

## Fonctionnalités

| Pour les visiteurs | Fonctionnement |
| --- | --- |
| **Trois langues** | Français par défaut, anglais, et arabe affiché de droite à gauche |
| **Formulaire de demande** | Prépare un message WhatsApp. Le site n’enregistre rien |
| **Galerie** | 18 photos et vidéos avec filtres. Les vidéos ne se chargent qu’à l’ouverture |
| **Cartes à la demande** | Google Maps ne se charge qu’après un clic |
| **Consultable hors ligne** | Après une première visite, la page d’accueil s’ouvre depuis une copie enregistrée |
| **Accessible** | Navigation au clavier, focus visible, contrôles HTML natifs et animations réduites sur demande |
| **Facile à partager** | Titres, descriptions et images d’aperçu dans chaque langue, données structurées et plan du site |

Lighthouse, mobile, sur une version de production locale (31 décembre 2026) :

| Page | Performance | Accessibilité | Bonnes pratiques | SEO |
| --- | --- | --- | --- | --- |
| Page d’accueil (FR) | 97 | 100 | 100 | 100 |
| Page d’accueil (EN) | 100 | 100 | 100 | 100 |
| Page d’accueil (AR) | 100 | 100 | 100 | 100 |

<sub>Les scores varient légèrement d’un test à l’autre. Les pages 404 et hors ligne sont volontairement exclues des moteurs de recherche.</sub>

## Technologies

| Couche | Outil | Rôle |
| --- | --- | --- |
| Framework | [Next.js](https://nextjs.org) 15.5, App Router | Pages générées à l’avance, images, métadonnées |
| Interface | [React](https://react.dev) 19 | Composants |
| Langage | [TypeScript](https://www.typescriptlang.org) 5.9 | Composants et données typés |
| Styles | [Tailwind CSS](https://tailwindcss.com) 3.4 | Classes utilitaires basées sur des variables CSS |
| Traduction | [next-intl](https://next-intl.dev) 3.26 | Routes et textes de chaque langue |
| Icônes | [Lucide](https://lucide.dev) | Icônes de l’interface |
| Hébergement | [Netlify](https://www.netlify.com) | Déploiement à chaque push sur `main` |

Les animations utilisent du CSS et de petits composants React, sans bibliothèque d’animation.

```mermaid
flowchart LR
  A["Le visiteur ouvre une adresse"] --> B{"Connecté ?"}
  B -- "Non" --> F["Page hors ligne ou copie enregistrée"]
  B -- "Oui" --> C{"Langue dans l’adresse ?"}
  C -- "Non" --> R["Redirection vers la langue du visiteur"]
  R --> C
  C -- "Page connue" --> D["Page d’accueil dans cette langue"]
  C -- "Page inconnue" --> E["Page 404"]
  classDef page fill:#1550b0,stroke:#001c54,color:#ffffff
  classDef alert fill:#d5071a,stroke:#ad0414,color:#ffffff
  class D page
  class E,F alert
```

## Démarrage

Il faut [Node.js](https://nodejs.org) 20 ou plus récent et npm. Aucune variable d’environnement ni clé API n’est nécessaire.

```bash
# Récupérer le code
git clone https://github.com/fekikarim/mallouka-landing.git
cd mallouka-landing

# Installer les paquets
npm install

# Lancer le serveur de développement
npm run dev
```

Ouvrez [localhost:3000](http://localhost:3000). L’adresse redirige vers `/fr`, `/en` ou `/ar` selon votre navigateur.

| Commande | Effet |
| --- | --- |
| `npm run dev` | Serveur de développement avec rechargement automatique |
| `npm run build` | Version de production |
| `npm run start` | Sert la version de production |
| `npm run lint` | Vérifie le code avec ESLint |

> [!NOTE]
> Pour voir les écrans spéciaux en local, ouvrez `/fr/offline` ou une mauvaise adresse comme `/fr/nope`. Le service worker est désactivé sur `localhost` : testez le vrai mode hors ligne sur le site en ligne.

## Structure du projet

```text
mallouka-landing/
├── app/
│   ├── [locale]/             Mise en page, accueil, erreur et hors ligne, par langue
│   ├── global-not-found.tsx  Page 404
│   ├── global-error.tsx      Page d’erreur si l’en-tête ou le pied de page échoue
│   └── globals.css           Variables de design et styles des composants
├── components/
│   ├── layout/               En-tête, menu, pied de page, barre d’action
│   └── ui/                   Formulaire, galerie, cartes, écrans 404, hors ligne et erreur
├── sections/                 Un fichier par section de la page d’accueil
├── data/                     Coordonnées, marques, galerie, équipe
├── messages/                 Tous les textes : fr.json, en.json, ar.json
├── lib/                      Liens de contact, métadonnées, données structurées
├── public/                   Images, vidéos, images de partage, service worker
├── docs/screenshots/         Captures utilisées dans ces fichiers
├── middleware.ts             Détection de la langue
└── next.config.js            En-têtes de sécurité, images, réécritures
```

## Modifier le contenu

| Pour modifier | Fichier |
| --- | --- |
| Un texte | `messages/fr.json`, `en.json` et `ar.json`, avec les mêmes clés dans les trois |
| Téléphone, adresses, horaires, réseaux sociaux | `data/company.ts` |
| Les marques de voitures | `data/brands.ts`, avec le logo dans `public/assets/car-models/` |
| Les photos et vidéos | `data/gallery.ts`, avec les légendes sous `gallery.galleryItems` dans `messages/` |
| L’équipe | `data/team.ts` |
| Couleurs, tailles, espacements | Les variables au début de `app/globals.css` |
| L’adresse du site | `SITE_URL` dans `lib/seo/constants.ts` |
| Les images de partage | `public/og/`, 1200 × 630 px. Les réseaux sociaux gardent les images en cache selon leur nom : renommez le fichier et mettez à jour son chemin dans `lib/seo/metadata.ts` |

> [!IMPORTANT]
> Après une modification de `public/service-worker.js`, augmentez le numéro de `CACHE_VERSION` pour que les navigateurs suppriment leurs anciennes copies.

## Système de design

Le style vient du logo et de la peinture des deux bâtiments : un mur blanc, une bande rouge et une base bleue.

| Variable | Valeur | Usage |
| --- | --- | --- |
| `wall` | `#ffffff` | Fond de page |
| `plaster` | `#f2f5f9` | Sections alternées |
| `navy` | `#001c54` | Titres et dessins |
| `paint` | `#1550b0` | Base bleue, liens, contour de focus |
| `stripe` | `#d5071a` | Bouton principal et bande rouge |
| `ink` | `#0a1733` | Texte courant |
| `muted` | `#475672` | Texte secondaire |

- **Polices :** Archivo, et Noto Kufi Arabic pour l’arabe, hébergées avec le site
- **Formes :** angles de 6 px, sans ombre ni dégradé
- **Mouvement :** position, rotation et opacité uniquement, jamais indispensable pour utiliser la page

## Déploiement et sécurité

Chaque push sur `main` est compilé et publié par Netlify. Avant de pousser, lancez :

```bash
npm run lint
npm run build
```

- Une Content Security Policy et d’autres en-têtes de sécurité sont définis dans `next.config.js`.
- Le site n’a ni base de données, ni comptes, ni traceurs.
- La page 404 globale utilise `globalNotFound`, une option expérimentale de Next.js. Vérifiez cette page après chaque mise à jour de Next.js.

## Contact

|  | Magasin : moteurs et pièces | Atelier mécanique |
| --- | --- | --- |
| **Adresse** | Rue Ibn El Jazzar, Bhar Lazreg, La Marsa, Tunis 2046 | Rue Jaber Ibn Hayen, El Bahr, Tunis 2070 |
| **Itinéraire** | [Ouvrir la carte](https://www.google.com/maps?cid=13034714754443133732) | [Ouvrir la carte](https://www.google.com/maps?cid=2047429183524695198) |

|  | Contact |
| --- | --- |
| **Téléphone** | [+216 24 270 888](tel:+21624270888) |
| **WhatsApp** | [+216 44 511 011](https://wa.me/21644511011) |
| **Email** | [malloukamotors21@gmail.com](mailto:malloukamotors21@gmail.com) |
| **Horaires** | Lundi à vendredi 8:30–17:30, samedi 8:30–15:30, fermé le dimanche |
| **Réseaux** | [Facebook](https://www.facebook.com/Mallouka.motors) · [Instagram](https://www.instagram.com/Mallouka.motors/) · [TikTok](https://www.tiktok.com/@allo.casse.auto.tn) · [LinkedIn](https://www.linkedin.com/company/mallouka-motors) |

## Auteur et droits

Conçu et développé par **Karim Feki**, également créateur de l’identité visuelle et du logo de Mallouka Motors.

[GitHub](https://github.com/fekikarim) · [LinkedIn](https://www.linkedin.com/in/karimfeki/) · [Portfolio](https://karimfeki.is-a.dev)

Copyright © 2003–2026 Mallouka Motors (anciennement Allo Casse Auto). Tous droits réservés. Les marques et logos automobiles appartiennent à leurs propriétaires respectifs.

<p align="center"><a href="#mallouka-motors">Retour en haut</a></p>
