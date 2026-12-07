# Aangan & Co. — Architectural Real Estate & Curated Residences

![HTML5](https://img.shields.io/badge/HTML5-Semantic_Markup-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Design_System-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla_ES5%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=171715)
![Dependencies](https://img.shields.io/badge/Dependencies-Zero-2B3A31?style=flat-square)

**Aangan & Co.** is a static, multi-page architectural real estate portal built with **HTML5**, **CSS3**, and **vanilla JavaScript**. Designed around an editorial gallery aesthetic, it showcases curated modernist residences, cast-iron lofts, historic townhouses, and coastal villas across six North American markets—complete with live search, multi-criteria filtering, interactive photo lightboxes, a monthly ownership estimator, and client shortlist persistence via `localStorage` with zero backend or build step required.

---

## Table of Contents

- [Key Features](#key-features)
- [Pages Overview](#pages-overview)
- [Curated Portfolio & Markets](#curated-portfolio--markets)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Demo Client Access & Persistence](#demo-client-access--persistence)
- [Architecture & Design System](#architecture--design-system)

---

## Key Features

- **Editorial Landing Page (`index.html`)**
  - Full-bleed twilight architectural hero with a docked quick-search bar (`Location`, `Property Type`, `Price Range`) that forwards filters directly to the catalog.
  - Live portfolio metrics strip (`12` active listings, `6` regional markets, dynamically computed median valuation).
  - Interactive collection tabs (`Featured`, `Modernist Houses`, `Urban Lofts`, `Townhouses & Estates`, `Villas & Penthouses`) and regional market cards.
  - Central query-string entry routing (`index.html?page=properties|property|about|contact|login`) that forwards any extra query parameters.

- **Architectural Property Directory (`pages/properties.html`)**
  - Live keyword search across neighborhood, street address, architect, and listing copy.
  - Multi-criteria filtering by **Location**, **Property Type**, **Price Range** (`Under $2M`, `$2M–$3.5M`, `$3.5M–$5M`, `$5M+`), and **Bedrooms** (`2+` to `5+`).
  - Sorting by **Featured Collection**, **Price (Low to High / High to Low)**, **Interior Area**, and **Year Built**.
  - Removable active filter chips, URL query-string synchronization (`history.replaceState`), empty-state recovery, and a **Saved Only** shortlist toggle with live badge count.

- **Property Dossier & Ownership Estimator (`pages/property.html?id=...`)**
  - 4-image architectural gallery with a full-screen, keyboard-accessible lightbox (`ArrowLeft`, `ArrowRight`, `Escape`), shareable listing link button, and save/unsave toggle.
  - Full architectural overview, key features list, and specifications table (architect/studio, lot size, solar exposure, ownership type, restoration year, property tax, and HOA).
  - Real-time **Estimated Monthly Ownership** calculator adjusting for down payment (`20%`–`40%`), interest rate (`%`), and loan term (`15-Year` or `30-Year Fixed`), plus monthly tax and HOA breakdown.
  - Assigned senior advisor card, validated private viewing request form, and similar residences recommendations.

- **Client Account & Shortlist (`pages/login.html`)**
  - Local Sign In and Create Account flows with validation, password show/hide toggles, and one-click demo client sign-in.
  - Authenticated dashboard displaying the user's synced saved properties shortlist and submitted viewing/contact inquiry history (tracked with `AR-XXXXXX` reference IDs).

- **Advisory Practice & Regional Studios (`pages/about.html`, `pages/contact.html`)**
  - Brokerage overview, core curation principles, and senior partner profiles (*Clara Hendrickson*, *Julian Voss*, *Marcus Lindholm*).
  - Three studio offices (New York, Los Angeles, Seattle) and a validated contact/valuation inquiry form supporting `?intent=Valuation` deep links.

---

## Pages Overview

| Page | Path | Purpose |
| :--- | :--- | :--- |
| **Home** | `index.html` | Hero search, live portfolio metrics, collection tabs, and regional markets |
| **Properties** | `pages/properties.html` | Keyword search, multi-criteria filtering, sorting, active chips, and saved view |
| **Property Dossier** | `pages/property.html?id=<id>` | Lightbox gallery, architectural specs, mortgage estimator, and viewing form |
| **About** | `pages/about.html` | Practice philosophy, curation standards, and senior advisory directory |
| **Contact** | `pages/contact.html` | Regional studio offices and validated advisory / valuation inquiry form |
| **Login / Account** | `pages/login.html` | Sign in, registration, saved residences shortlist, and inquiry log |

---

## Curated Portfolio & Markets

The dataset (`js/data.js`) ships with **12 curated listings** across **5 property types** (`Loft`, `House`, `Townhouse`, `Penthouse`, `Villa`) and **6 regional markets**:

| Market | Featured Neighborhoods | Architectural Focus |
| :--- | :--- | :--- |
| **New York** | Tribeca · West Village · SoHo | Full-floor cast-iron lofts and landmarked single-family townhouses |
| **Los Angeles** | Silver Lake · Venice | Indoor-outdoor courtyard villas and hillside modernism |
| **San Francisco** | Pacific Heights · Presidio | Sky penthouses and sculpted urban villas with Bay views |
| **Seattle** | Madison Park · Bainbridge | Cedar, basalt, and steel waterfront sanctuaries |
| **Austin** | Westlake Hills | Cut Texas limestone pavilions beneath heritage live oaks |
| **Hudson Valley** | Garrison · Millbrook | Meadow timber retreats and fieldstone estates |

---

## Project Structure

```text
Aangan/
├── index.html                    # Main landing page & ?page= entry router
├── README.md                     # Project documentation
├── assets/
│   └── images/                   # 19 locally bundled architectural photographs (.jpg)
├── css/
│   └── styles.css                # Design tokens, typography, layout & responsive rules
├── js/
│   ├── data.js                   # 12 residences, 6 markets, 3 advisors & 3 studio offices
│   ├── storage.js                # localStorage persistence (favourites, auth, inquiries)
│   ├── components.js             # Path-aware header, footer, property cards, drawer & toasts
│   ├── home.js                   # Hero search, collection tabs, markets grid & stats
│   ├── properties.js             # Catalog filtering, sorting, chips & URL query sync
│   ├── property-detail.js        # Gallery lightbox, ownership calculator & viewing form
│   ├── about.js                  # Senior partner directory rendering
│   ├── contact.js                # Studio offices & validated contact/valuation form
│   └── auth.js                   # Sign in, registration & client shortlist dashboard
└── pages/
    ├── properties.html           # Filterable & sortable property catalog
    ├── property.html             # Individual residence dossier
    ├── about.html                # Advisory overview & partners
    ├── contact.html              # Studios & inquiry form
    └── login.html                # Client portal & saved shortlist
```

---

## Getting Started

All assets are stored locally and scripts use standard `<script defer>` tags (no bundler, Node runtime, or ES-module CORS server required).

### Option 1: Open Directly
1. Clone the repository:
   ```bash
   git clone https://github.com/Xiao-Harsh/Aangan.git
   cd Aangan
   ```
2. Double-click `index.html` or open it directly in Chrome, Edge, Firefox, or Safari.

### Option 2: Run a Local Static Server
```bash
# Using Python 3
python -m http.server 8000
```
Or with Node.js:
```bash
npx serve .
```
Then open `http://localhost:8000/index.html` (or the URL printed by `serve`).

---

## Demo Client Access & Persistence

- **One-Click Demo Login:** On `pages/login.html`, click **Sign In With Demo Client Account** or sign in manually with:
  - **Email:** `claire.bennett@Aanganclient.com`
  - **Password:** `AanganDemo2026`
- **Local Registration:** Create a new local account anytime via the **Create Account** tab (requires a valid email and an 8+ character password).
- **Client-Side Storage Keys:** All user state is persisted in `localStorage` via `js/storage.js` (with an automatic in-memory fallback if storage is restricted):
  - `Aangan_favorites_v1` — Saved property IDs
  - `Aangan_users_v1` — Registered accounts + seeded demo client
  - `Aangan_session_v1` — Active signed-in session
  - `Aangan_inquiries_v1` — Viewing & contact submissions (up to 25 most recent)
  - `Aangan_newsletter_v1` — Footer newsletter subscriptions

---

## Architecture & Design System

- **Modular Vanilla JavaScript:** Uses an IIFE module pattern under the `window.EstReal` namespace (`data`, `storage`, `ui`), avoiding global namespace pollution and build-tool overhead.
- **Path-Aware Components:** `js/components.js` resolves relative asset and page URLs dynamically from `<body data-root="...">` so both `index.html` and `pages/*.html` share the exact same header, footer, mobile drawer, and card templates.
- **Editorial CSS3 Design Tokens (`css/styles.css`):**
  - **Typography:** `Newsreader` (serif display headings) paired with `Plus Jakarta Sans` (UI & tabular numerals).
  - **Palette:** Warm stone canvas (`#F8F7F4`), crisp white cards (`#FFFFFF`), deep charcoal ink (`#171715`), forest slate accent (`#2B3A31`), and warm bronze highlights (`#8A6243`).
  - **Responsive & Accessible:** Fluid CSS Grid/Flexbox layouts, `aria-live` status regions, keyboard-navigable lightbox, and accessible mobile navigation drawer.
