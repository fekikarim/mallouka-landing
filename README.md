<div align="center">

<a href="https://mallouka-motors.netlify.app/en"><img src="public/og/en.jpg" width="100%" alt="Mallouka Motors: engines imported from Europe, fitted in our workshop"></a>

# Mallouka Motors

The website of Mallouka Motors, an engine importer, parts shop and mechanical workshop in Tunis.<br>One page, three languages, and a WhatsApp message ready to send.

<strong>English</strong> · <a href="README.fr.md">Français</a> · <a href="README.ar.md">العربية</a>

<p>
  <img alt="Next.js 15.5" src="https://img.shields.io/badge/Next.js-15.5-001c54?style=flat-square&logo=nextdotjs&logoColor=white">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-1550b0?style=flat-square&logo=react&logoColor=white">
  <img alt="TypeScript 5.9" src="https://img.shields.io/badge/TypeScript-5.9-1550b0?style=flat-square&logo=typescript&logoColor=white">
  <img alt="Tailwind CSS 3.4" src="https://img.shields.io/badge/Tailwind%20CSS-3.4-1550b0?style=flat-square&logo=tailwindcss&logoColor=white">
  <img alt="next-intl 3.26" src="https://img.shields.io/badge/next--intl-3.26-1550b0?style=flat-square&logo=googletranslate&logoColor=white">
  <img alt="Netlify live" src="https://img.shields.io/badge/Netlify-live-d5071a?style=flat-square&logo=netlify&logoColor=white">
</p>

<strong><a href="https://mallouka-motors.netlify.app/en">Visit the site</a></strong>

<sub><a href="#about-the-project">About the project</a> · <a href="#screens">Screens</a> · <a href="#features">Features</a> · <a href="#technology">Technology</a> · <a href="#getting-started">Getting started</a> · <a href="#project-structure">Project structure</a> · <a href="#changing-the-content">Changing the content</a> · <a href="#design-system">Design system</a> · <a href="#deployment-and-security">Deployment and security</a> · <a href="#contact">Contact</a> · <a href="#author-and-rights">Author and rights</a></sub>

</div>

---

## About the project

Mallouka Motors imports engines, gearboxes and spare parts from Europe, sells them in its shop and fits them in its own workshop. Many customers still know it as **Allo Casse Auto**.

The site has one job: help a driver ask for the right part. Visitors pick a make, describe the car, and WhatsApp opens with the message already written.

| Year | Name | What changed |
| --- | --- | --- |
| 2003 | Marsa Casse | The first years in automotive services, in La Marsa |
| 2012 | Allo Casse Auto | A new name and more services, for customers across Tunisia |
| 2020 | Mallouka Motors | Two addresses and a complete offer, from the part to the fitting |

## Screens

<p align="center">
  <img src="docs/screenshots/en/home.webp" width="100%" alt="Home page">
  <br><sub>Home page</sub>
</p>

<p align="center">
  <img src="docs/screenshots/en/request.webp" width="100%" alt="Request form: 29 makes and a message written as you type">
  <br><sub>Request form: 29 makes and a message written as you type</sub>
</p>

<p align="center">
  <img src="docs/screenshots/en/phones.webp" width="100%" alt="On a phone: call and WhatsApp buttons stay within reach">
  <br><sub>On a phone: call and WhatsApp buttons stay within reach</sub>
</p>

### When something goes wrong

A wrong address, a lost connection or a crash each has its own screen. Each one shows a car part you can recognise, says what happened, and offers a way forward.

<table>
  <tr>
    <td width="33%" valign="top">
      <a href="docs/screenshots/en/404.webp"><img src="docs/screenshots/en/404.webp" alt="404: page not found"></a>
      <br><strong>404: page not found</strong><br>The 0 is a brake disc. Spin it by mouse, touch or keyboard.
    </td>
    <td width="33%" valign="top">
      <a href="docs/screenshots/en/offline.webp"><img src="docs/screenshots/en/offline.webp" alt="Offline"></a>
      <br><strong>Offline</strong><br>A flat battery. It reconnects while the network is tested, then the page loads.
    </td>
    <td width="33%" valign="top">
      <a href="docs/screenshots/en/error.webp"><img src="docs/screenshots/en/error.webp" alt="Error"></a>
      <br><strong>Error</strong><br>A stalled engine. Hold the dial to rev it, or restart the page.
    </td>
  </tr>
</table>

## Features

| For visitors | How it works |
| --- | --- |
| **Three languages** | French by default, English, and Arabic laid out from right to left |
| **Request form** | Builds a WhatsApp message. The site stores nothing |
| **Gallery** | 18 photos and videos with filters. Videos load only when opened |
| **Maps on demand** | Google Maps loads only after a click |
| **Works offline** | After a first visit, the home page opens from a saved copy |
| **Accessible** | Keyboard use, visible focus, native HTML controls, and reduced motion respected |
| **Easy to share** | Page titles, descriptions and preview images in each language, plus structured data and a sitemap |

Lighthouse, mobile, on a local production build (31 December 2026):

| Page | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Home page (FR) | 97 | 100 | 100 | 100 |
| Home page (EN) | 100 | 100 | 100 | 100 |
| Home page (AR) | 100 | 100 | 100 | 100 |

<sub>Scores vary slightly between runs. The 404 and offline pages are kept out of search engines on purpose.</sub>

## Technology

| Layer | Tool | Role |
| --- | --- | --- |
| Framework | [Next.js](https://nextjs.org) 15.5, App Router | Pages built in advance, images, metadata |
| Interface | [React](https://react.dev) 19 | Components |
| Language | [TypeScript](https://www.typescriptlang.org) 5.9 | Typed components and data |
| Styles | [Tailwind CSS](https://tailwindcss.com) 3.4 | Utilities on top of CSS variables |
| Translation | [next-intl](https://next-intl.dev) 3.26 | Routes and text for each language |
| Icons | [Lucide](https://lucide.dev) | Interface icons |
| Hosting | [Netlify](https://www.netlify.com) | Deploys on every push to `main` |

Animations use CSS and small React components, with no animation library.

```mermaid
flowchart LR
  A["Visitor opens an address"] --> B{"Connected?"}
  B -- "No" --> F["Offline page, or saved copy"]
  B -- "Yes" --> C{"Language in the address?"}
  C -- "No" --> R["Redirect to the visitor's language"]
  R --> C
  C -- "Known page" --> D["Home page in that language"]
  C -- "Unknown page" --> E["404 page"]
  classDef page fill:#1550b0,stroke:#001c54,color:#ffffff
  classDef alert fill:#d5071a,stroke:#ad0414,color:#ffffff
  class D page
  class E,F alert
```

## Getting started

You need [Node.js](https://nodejs.org) 20 or newer and npm. No environment variables or API keys are required.

```bash
# Get the code
git clone https://github.com/fekikarim/mallouka-landing.git
cd mallouka-landing

# Install the packages
npm install

# Start the development server
npm run dev
```

Open [localhost:3000](http://localhost:3000). It redirects to `/fr`, `/en` or `/ar`, depending on your browser.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with live reload |
| `npm run build` | Production build |
| `npm run start` | Serves the production build |
| `npm run lint` | Checks the code with ESLint |

> [!NOTE]
> To see the special screens locally, open `/en/offline` or any wrong address such as `/en/nope`. The service worker is switched off on `localhost`, so test real offline use on the live site.

## Project structure

```text
mallouka-landing/
├── app/
│   ├── [locale]/             One layout, home page, error page and offline page per language
│   ├── global-not-found.tsx  404 page
│   ├── global-error.tsx      Error page when the header or footer itself fails
│   └── globals.css           Design tokens and component styles
├── components/
│   ├── layout/               Header, menu, footer, action bar
│   └── ui/                   Form, gallery, maps, and the 404, offline and error screens
├── sections/                 One file per section of the home page
├── data/                     Contact details, makes, gallery, team
├── messages/                 All text: fr.json, en.json, ar.json
├── lib/                      Contact links, metadata, structured data
├── public/                   Images, videos, share images, service worker
├── docs/screenshots/         Screenshots used in these files
├── middleware.ts             Language detection
└── next.config.js            Security headers, images, rewrites
```

## Changing the content

| To change | Edit |
| --- | --- |
| Any text | `messages/fr.json`, `en.json` and `ar.json`, with the same keys in all three |
| Phone, addresses, hours, social links | `data/company.ts` |
| Car makes | `data/brands.ts`, with the logo in `public/assets/car-models/` |
| Photos and videos | `data/gallery.ts`, with captions under `gallery.galleryItems` in `messages/` |
| Team | `data/team.ts` |
| Colours, sizes, spacing | The variables at the top of `app/globals.css` |
| Site address | `SITE_URL` in `lib/seo/constants.ts` |
| Share images | `public/og/`, 1200 × 630 px. Social networks cache by file name, so rename the file and update its path in `lib/seo/metadata.ts` |

> [!IMPORTANT]
> After changing `public/service-worker.js`, raise the number in `CACHE_VERSION` so that browsers drop their old copies.

## Design system

The look comes from the logo and the paint on both buildings: a white wall, a red stripe and a blue base.

| Token | Value | Use |
| --- | --- | --- |
| `wall` | `#ffffff` | Page background |
| `plaster` | `#f2f5f9` | Alternate sections |
| `navy` | `#001c54` | Headings and drawings |
| `paint` | `#1550b0` | Blue base, links, focus outline |
| `stripe` | `#d5071a` | Main button and red stripe |
| `ink` | `#0a1733` | Body text |
| `muted` | `#475672` | Secondary text |

- **Fonts:** Archivo, and Noto Kufi Arabic for Arabic, both hosted with the site
- **Shapes:** 6 px corners, no shadows or gradients
- **Motion:** only position, rotation and opacity, and never required to use the page

## Deployment and security

Every push to `main` is built and published by Netlify. Before pushing, run:

```bash
npm run lint
npm run build
```

- A Content Security Policy and other security headers are set in `next.config.js`.
- The site has no database, accounts or trackers.
- The global 404 page uses `globalNotFound`, an experimental Next.js option. Check that page after every Next.js upgrade.

## Contact

|  | Shop: engines and parts | Mechanical workshop |
| --- | --- | --- |
| **Address** | Rue Ibn El Jazzar, Bhar Lazreg, La Marsa, Tunis 2046 | Rue Jaber Ibn Hayen, El Bahr, Tunis 2070 |
| **Directions** | [Open the map](https://www.google.com/maps?cid=13034714754443133732) | [Open the map](https://www.google.com/maps?cid=2047429183524695198) |

|  | Contact |
| --- | --- |
| **Phone** | [+216 24 270 888](tel:+21624270888) |
| **WhatsApp** | [+216 44 511 011](https://wa.me/21644511011) |
| **Email** | [malloukamotors21@gmail.com](mailto:malloukamotors21@gmail.com) |
| **Hours** | Monday to Friday 8:30–17:30, Saturday 8:30–15:30, closed on Sunday |
| **Social** | [Facebook](https://www.facebook.com/Mallouka.motors) · [Instagram](https://www.instagram.com/Mallouka.motors/) · [TikTok](https://www.tiktok.com/@allo.casse.auto.tn) · [LinkedIn](https://www.linkedin.com/company/mallouka-motors) |

## Author and rights

Designed and developed by **Karim Feki**, who also created the Mallouka Motors brand identity and logo.

[GitHub](https://github.com/fekikarim) · [LinkedIn](https://www.linkedin.com/in/karimfeki/) · [Portfolio](https://karimfeki.is-a.dev)

Copyright © 2003–2026 Mallouka Motors (formerly Allo Casse Auto). All rights reserved. Car makes and logos belong to their respective owners.

<p align="center"><a href="#mallouka-motors">Back to top</a></p>
