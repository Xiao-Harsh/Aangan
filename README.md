# Aangan & Co. — Real Estate Property Listing Portal

A modern, minimal real estate property listing portal built with **HTML5**, **CSS3**, and **vanilla JavaScript**, featuring local architectural photography, client-side filtering, saved properties, and dedicated multi-page views without any backend or external frameworks.

---

## Key Features

- **Editorial Landing Page**: Architectural hero showcase, docked search bar (`Location`, `Property Type`, `Price Range`), portfolio stats, collection filter tabs, and regional market cards.
- **Property Directory**: Live keyword search, multi-criteria filtering (location, type, price bracket, bedrooms), sorting (featured, price, area, year built), active filter chips, and a `Saved Only` shortlist toggle.
- **Property Dossier**: Interactive 4-image architectural gallery with full-screen keyboard-navigable lightbox, specifications table, live monthly ownership estimator, assigned advisor card, and private viewing request form.
- **Client Account & Shortlist**: Local sign-in and account registration (`localStorage`), demo client quick login, synced favourites across all pages, and submitted viewing inquiry history.
- **Responsive Design**: Adaptive navigation bar with accessible mobile drawer, neutral palette, subtle shadows, minimal corners, and fluid grid layouts across desktop, tablet, and mobile viewports.

---

## Project Structure

```text
EstReal/
├── index.html                  # Main entry & Home page (handles ?page= routing too)
├── README.md                   # Project documentation
├── pages/                      # Dedicated HTML sub-pages
│   ├── properties.html         # Filterable & sortable property catalog
│   ├── property.html           # Property details, gallery, calculator & viewing form
│   ├── about.html              # Practice overview, principles & senior partners
│   ├── contact.html            # Regional studios & validated advisory inquiry form
│   └── login.html              # Sign in, register & client shortlist dashboard
├── css/
│   └── styles.css              # Design tokens, typography, layout & responsive rules
├── js/
│   ├── data.js                 # Curated dataset (12 residences, markets, advisors, offices)
│   ├── storage.js              # localStorage persistence (favourites, auth, inquiries)
│   ├── components.js           # Path-aware header, footer, cards, mobile nav & toasts
│   ├── home.js                 # Home page hero search & collection tabs
│   ├── properties.js           # Catalog filtering, sorting & URL query sync
│   ├── property-detail.js      # Property gallery lightbox, estimator & viewing form
│   ├── about.js                # Advisors directory rendering
│   ├── contact.js              # Contact form validation & submission
│   └── auth.js                 # Login, registration & authenticated client view
└── assets/
    └── images/                 # 19 locally stored architectural photographs
```

---

## Getting Started

Because all assets are stored locally and scripts use standard browser `<script defer>` loading without ES-module CORS restrictions, you can run the portal in either of two ways:

### Option 1: Open Directly
Double-click `index.html` (or open it in Chrome, Edge, Firefox, or Safari).

### Option 2: Run a Local Static Server
```bash
# Python 3
python -m http.server 8000
```
Then visit `http://localhost:8000/index.html`.

---

## Pages Overview

| Page | Path | Purpose |
| :--- | :--- | :--- |
| **Home** | `index.html` | Hero search, featured listings, collection tabs & regional markets |
| **Properties** | `pages/properties.html` | Search, multi-filtering, sorting & saved shortlist view |
| **Property Details** | `pages/property.html?id=...` | Gallery lightbox, specs, mortgage calculator & viewing request |
| **About** | `pages/about.html` | Brokerage philosophy, methodology & partner profiles |
| **Contact** | `pages/contact.html` | Studio offices & inquiry / property valuation form |
| **Login / Account** | `pages/login.html` | Sign in, registration, saved properties & inquiry history |

---

## Demo Client Access & Local Storage

- On `pages/login.html`, click **Sign In With Demo Client Account** (or use `claire.bennett@Aanganclient.com` / `AanganDemo2026`).
- You can also register a new local account directly via the **Create Account** tab.
- Favourites, user accounts, sessions, newsletter sign-ups, and submitted viewing inquiries are persisted locally in the browser via `localStorage` (`js/storage.js`).

---

## Built With

- **HTML5** — Semantic multi-page markup with accessible ARIA controls
- **CSS3** — Custom properties, CSS Grid, Flexbox, and responsive media queries
- **Vanilla JavaScript** — Modular IIFE pattern under the `window.EstReal` namespace
