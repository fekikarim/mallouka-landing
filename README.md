<div align="center">

  <img src="public/assets/logo/mallouka-motors-logo-transparent.svg" alt="Mallouka Motors Logo" width="160" height="160" />

  # Mallouka Motors Official Landing Page
  
  **Tunisia's Trusted Automotive Specialists Since 2003**  
  *Known for years as **Allo Casse Auto***

  <p align="center">
    <a href="https://mallouka-motors.netlify.app" target="_blank">
      <img src="https://img.shields.io/badge/Production-mallouka--motors.netlify.app-2d96da?style=for-the-badge&logo=netlify&logoColor=white" alt="Production Ready" />
    </a>
    <a href="https://nextjs.org" target="_blank">
      <img src="https://img.shields.io/badge/Next.js-15.5-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
    </a>
    <a href="https://react.dev" target="_blank">
      <img src="https://img.shields.io/badge/React-19.0.0-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
    </a>
    <a href="https://www.typescriptlang.org" target="_blank">
      <img src="https://img.shields.io/badge/TypeScript-5.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    </a>
    <a href="https://tailwindcss.com" target="_blank">
      <img src="https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    </a>
  </p>

  <p align="center">
    <strong>Languages Supported:</strong> English (<code>/en</code>) • Français (<code>/fr</code>) • العربية (<code>/ar</code> with native RTL)
  </p>

  <p align="center">
    <a href="#-project-overview">Project Overview</a> •
    <a href="#-branding--heritage">Branding & Heritage</a> •
    <a href="#-core-features">Features</a> •
    <a href="#-technology-stack">Tech Stack</a> •
    <a href="#-architecture--directory-structure">Architecture</a> •
    <a href="#-project-sections">Sections</a> •
    <a href="#-enterprise-contact--branches">Contact & Branches</a> •
    <a href="#-author--credits">Author</a>
  </p>

</div>

---

## 🌟 Executive Summary

**Mallouka Motors** (formerly founded as *Marsa Casse* in 2003 and long recognized across Tunisia and North Africa as *Allo Casse Auto*) is a premier automotive enterprise specializing in certified imported engines, gearboxes, electrical components, and automotive spare parts imported directly from European partners (France, Belgium, Germany, Italy, and Spain).

This repository contains the **official corporate landing page and digital showroom** for Mallouka Motors. Engineered with **Next.js 15+ App Router**, **React 19**, **TypeScript**, and **Tailwind CSS**, the platform delivers an ultra-high performance, multi-lingual, and fully accessible web experience engineered to international corporate standards.

- 🌐 **Official Production URL**: [https://mallouka-motors.netlify.app](https://mallouka-motors.netlify.app)
- 🏢 **Official Brand Name**: Mallouka Motors
- 📜 **Historical Public Heritage**: Allo Casse Auto (*"Known for years as Allo Casse Auto"*)
- 📍 **Headquarters**: Bhar Lazreg, La Marsa, Tunis, Tunisia

---

## 🏢 Branding & Heritage Strategy

Over more than two decades, the enterprise evolved across three key milestones:

```mermaid
timeline
    title Mallouka Motors Enterprise Evolution
    2003 : Marsa Casse : Founded in La Marsa, pioneering imported automotive parts & mechanical repairs
    2012 : Allo Casse Auto : Major nationwide expansion & iconic brand identity recognized by tens of thousands
    2020 : Mallouka Motors : Modern corporate restructuring, international logistics & multi-branch expansion
    Present : Unified Digital Identity : Official Mallouka Motors brand preserving full Allo Casse Auto heritage
```

### Design Tokens
The palette comes from the logo and from the paintwork on both premises: white wall, red stripe, blue base. Every token is a CSS variable in `app/globals.css`; `tailwind.config.ts` only gives them names.

| Token | Value | Use |
| :--- | :--- | :--- |
| `wall` / `plaster` | `#ffffff` / `#f2f5f9` | Page and alternate section backgrounds |
| `navy` | `#001c54` | Headings, secondary buttons, the process section |
| `paint` | `#1550b0` | Blue base, links, focus rings |
| `stripe` | `#d5071a` | Primary button only, plus the painted stripe |
| `ink` / `muted` | `#0a1733` / `#475672` | Body and secondary text |
| Fonts | Archivo, Noto Kufi Arabic | Self-hosted through `next/font` |

Rules: one red action per view, 6px corners, no shadows or gradients, and motion only through `transform` and `opacity` with a `prefers-reduced-motion` fallback.

---

## ⚡ Core Features & Technical Highlights

### 1. Seamless Multi-Language Architecture (i18n & RTL)
- Built on **`next-intl`** with zero-layout-shift routing (`/en`, `/fr`, `/ar`).
- Full Bidirectional Support: Dynamically sets document attributes (`dir="rtl" lang="ar"`) ensuring natural right-to-left flow for Arabic users.
- Visible FR / EN / ع links in the sticky header.

### 2. High-Performance Media & Asset Delivery
- Next.js Image Optimization utilizing modern **AVIF** and **WebP** formats with responsive srcSets.
- Local 720p MP4 videos that load only when opened.
- Dynamic lightbox modal for visual examination of imported engines, showroom floor, and mechanical equipment.

### 3. Enterprise SEO & Social Graph (CWV-Optimized)
- Complete JSON-LD Structured Data (`schema.org/AutoRepair`) for enhanced Google Rich Snippets.
- Canonical URLs, and generated `sitemap.xml` (with language alternates) and `robots.txt`.
- Every page calls `buildMetadata()` in `lib/seo/metadata.ts` from its own `generateMetadata`, which sets the title, description, canonical, Open Graph and Twitter tags. The site address is set once, in `lib/seo/constants.ts`.
- Share images are `public/og/{fr,en,ar}.jpg` (1200×630). Rename the file when the picture changes, because social networks cache images by address.
- OpenGraph and Twitter Cards metadata pre-configured with multi-lingual fallbacks.

### 4. Interactive & Accessible UI System
- Request form that turns make, model and need into a ready WhatsApp message. The site stores nothing.
- Native `<dialog>`, `<details>` and radio inputs, so keyboard and screen readers work without extra libraries.
- Google Maps loads only when a visitor asks for it.
- Content Security Policy and other security headers in `next.config.js`.

---

## 🛠️ Technology Stack

```mermaid
graph TD
    Client[Web Browser / Client] --> CDN[Netlify Global Edge CDN]
    CDN --> NextApp[Next.js 15.5 App Router]
    
    subgraph Frontend Architecture
        NextApp --> I18n[next-intl Routing: en / fr / ar]
        NextApp --> Sections[11 Page Sections]
        NextApp --> UI[Tailwind CSS + CSS-only motion]
        NextApp --> SEO[Schema.org JSON-LD + OpenGraph Generator]
    end

    subgraph Data & Assets Layer
        Sections --> DataStore[Structured TypeScript Data Stores]
        Sections --> MediaAssets[AVIF / WebP / SVG Asset Pipeline]
    end
```

| Layer | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Core Framework** | [Next.js](https://nextjs.org/) (App Router) | `^15.5` | Server-side rendering, static site generation, routing |
| **UI Library** | [React](https://react.dev/) | `^19.0.0` | Declarative component architecture |
| **Type Safety** | [TypeScript](https://www.typescriptlang.org/) | `^5.3.0` | Strict static typing across components and data |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | `^3.4.0` | Utility-first responsive styling and design tokens |
| **Internationalization** | [next-intl](https://next-intl-docs.vercel.app/) | `^3.0.0` | Multi-language translation dictionaries & middleware |
| **Icons** | [Lucide React](https://lucide.dev/) | `^0.468.0` | Crisp modern vector iconography |

---

## 📂 Architecture & Directory Structure

```
mallouka-landing/
├── app/
│   ├── [locale]/           # Layout, page, error, offline
│   ├── global-not-found.tsx # 404 page, in the language of the address
│   ├── global-error.tsx    # Error page when the header or footer itself fails
│   ├── fonts.ts            # Archivo and Noto Kufi Arabic
│   ├── globals.css         # Design tokens and component classes
│   └── sitemap.ts
├── components/
│   ├── layout/             # Header, mobile menu, language links, action bar, footer
│   └── ui/                 # Request form, gallery, map, hours, logo, status page
├── data/                   # Company, brands, gallery and team records
├── lib/                    # Contact links, class names, SEO metadata
├── messages/               # fr.json, en.json, ar.json (all page copy)
├── public/                 # Images, videos, icons, service worker
├── sections/               # One file per page section
├── middleware.ts           # Locale detection
├── next.config.js          # Security headers, image sizes, next-intl
└── tailwind.config.ts      # Names for the CSS variables
```

---

## 📑 Project Sections

1. **Hero** (`hero.tsx`): offer, main actions, key figures
2. **Request** (`request.tsx`): 29 makes and the WhatsApp message builder
3. **Services** (`services.tsx`): shop and workshop
4. **Process** (`process.tsx`): four steps, plus the custom order
5. **Why choose us** (`why-choose.tsx`)
6. **About** (`about.tsx`): history since 2003, mission, vision, values
7. **Gallery** (`gallery.tsx`): photos and videos with filters
8. **Testimonials** (`testimonials.tsx`)
9. **Team** (`team.tsx`): direct call and WhatsApp links
10. **FAQ** (`faq.tsx`)
11. **Contact** (`contact.tsx`): both addresses, maps, opening hours

---

## 🚀 Getting Started Locally

### Prerequisites
- **Node.js**: `v18.18.0` or higher (Node 20+ recommended)
- **npm** or **pnpm** installed on your system

### Installation & Execution
```bash
# 1. Clone the repository
git clone https://github.com/fekikarim/mallouka-landing.git
cd mallouka-landing

# 2. Install dependencies
npm install

# 3. Launch development server
npm run dev

# 4. Open in browser
# Accessible at: http://localhost:3000 (auto-redirects to /fr or /en)
```

### Production Build
```bash
# Create optimized production build
npm run build

# Start local production runtime
npm run start
```

---

## 🏢 Enterprise Contact & Locations

| Location / Channel | Information | Direct Action |
| :--- | :--- | :--- |
| **Branch 1: Spare Parts & Engines** | Rue Ibn El Jazzar, Bhar Lazreg, La Marsa, Tunis 2046 | [Open in Google Maps](https://maps.app.goo.gl/Hrv1fa1jRtX3vc4y9) |
| **Branch 2: Mechanical Workshop** | Rue Jaber Ibn Hayen, El Bahr, Tunis 2070 | [Open in Google Maps](https://maps.app.goo.gl/6d4xHMM6T7qcaji78) |
| **Customer Support Phone** | `+216 24 270 888` | [Call Support](tel:+21624270888) |
| **Direct WhatsApp Inquiries** | `+216 44 511 011` | [Chat on WhatsApp](https://wa.me/21644511011) |
| **Official Email** | `malloukamotors21@gmail.com` | [Send Email](mailto:malloukamotors21@gmail.com) |
| **LinkedIn Company** | `company/mallouka-motors` | [View LinkedIn](https://www.linkedin.com/company/mallouka-motors) |
| **Facebook Official** | `@Mallouka.motors` | [View Facebook](https://www.facebook.com/Mallouka.motors) |
| **Instagram Official** | `@Mallouka.motors` | [View Instagram](https://www.instagram.com/Mallouka.motors/) |

---

## 👤 Author & Credits

This project was conceived, designed, and engineered exclusively by **Karim Feki** as the official digital flagship for **Mallouka Motors Entreprise**.

| Avatar | Name | Role | Links |
| :---: | :--- | :--- | :--- |
| <img src="https://github.com/fekikarim.png" width="48" height="48" style="border-radius:50%"> | **Karim Feki** | Full Project Conception, End-to-End Development, Architecture, Corporate Branding & Logo Creation | [GitHub](https://github.com/fekikarim) • [LinkedIn](https://www.linkedin.com/in/karimfeki) • [Portfolio](https://karimfeki.is-a.dev) |

---

## 📄 License & Rights

Copyright © 2003–2026 **Mallouka Motors** (formerly *Allo Casse Auto*). All rights reserved.  
All brand trademarks, vehicle logos, and corporate emblems displayed on this platform are the registered intellectual property of their respective manufacturer OEM entities.
