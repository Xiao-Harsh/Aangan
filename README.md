# Aangan & Co. — Indian Residential Advisory

![HTML5](https://img.shields.io/badge/HTML5-Semantic_Markup-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Design_System-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla_ES5%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=171715)
![Dependencies](https://img.shields.io/badge/Dependencies-Zero-2B3A31?style=flat-square)

**Aangan & Co.** is a static, multi-page Indian residential real estate portal built with **HTML5**, **CSS3**, and **vanilla JavaScript**. It showcases freehold bungalows, coastal pool villas, city apartments, and sea-facing penthouses across six Indian cities—with live search, multi-criteria filtering in `₹ Crore`, an interactive gallery lightbox, an Indian Home Loan & EMI estimator, and client shortlist persistence via `localStorage` with zero backend or build step.

---

## Table of Contents

- [Key Features](#key-features)
- [Pages Overview](#pages-overview)
- [Indian Portfolio & Markets](#indian-portfolio--markets)
- [Regional Studios & Partners](#regional-studios--partners)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Demo Client Access & Persistence](#demo-client-access--persistence)
- [Architecture & Design System](#architecture--design-system)

---

## Key Features

- **Landing Page (`index.html`)**
  - Hero showcase with a quick-search bar (`City`, `Property Type`, `Budget`) forwarding selected filters to the property directory.
  - Live portfolio metrics strip (`12` active listings, `6` Indian markets, dynamically calculated median listing price of `₹16.85 Cr`, and `3` advisory studios).
  - Collection tabs (`Featured`, `Bungalows`, `Villas`, `Apartments & Penthouses`) and Indian market cards.
  - Query-string entry routing (`index.html?page=properties|property|add-property|about|contact|login`) forwarding extra parameters.

- **Property Directory (`pages/properties.html`)**
  - Live keyword search across neighbourhood, street address, architect, and listing description.
  - Multi-criteria filtering by **Location** (`Mumbai`, `New Delhi`, `Bengaluru`, `Goa`, `Alibaug`, `Hyderabad`), **Property Type** (`Bungalow`, `Villa`, `Apartment`, `Penthouse`), **Budget** (`Under ₹10 Cr`, `₹10 Cr – ₹18 Cr`, `₹18 Cr – ₹30 Cr`, `₹30 Cr+`), and **Bedrooms** (`2+` to `5+`).
  - Sorting by **Featured Collection**, **Price (Low to High / High to Low)**, **Area (Largest First)**, and **Year Built (Newest)**.
  - Removable active filter chips, URL query-string sync (`history.replaceState`), empty-state reset, and a **Saved Only** shortlist toggle.

- **Property Details & Home Loan EMI Estimator (`pages/property.html?id=...`)**
  - 4-image gallery with thumbnail switching and a keyboard-accessible full-screen lightbox (`ArrowLeft`, `ArrowRight`, `Escape`), copy-link share button, and save toggle.
  - Headline price in `₹ Cr`, calculated per-sq-ft rate (`₹ / sq ft`), carpet/built-up area, plot/outdoor details, orientation, Indian title & ownership type (`Freehold`, `Freehold (A-Khata)`, `Freehold NA Plot`, `Freehold Co-operative Society`), annual municipal tax (`₹ / yr`), and monthly society maintenance (`₹ / mo`).
  - Real-time **Home Loan & EMI Estimator** using Indian lending defaults (**`25%`** down payment, **`8.50% p.a.`** interest rate, **`20 Years`** tenure; adjustable across `20%`–`40%` down payment and `15`–`30` year tenures), displaying monthly EMI plus municipal tax and society maintenance in `en-IN` rupee formatting.
  - Assigned regional partner card, validated site visit request form, and similar residences.

- **Add Property Form (`pages/add-property.html`)**
  - Validated listing submission form (title, property type, Indian city, locality, address, INR asking price with live `₹ Cr / L` preview, carpet/built-up area, bedrooms, bathrooms, year built, ownership type, and description).
  - Live property card preview and `localStorage` persistence (`Aangan_custom_properties_v1`) so newly added listings appear immediately in the directory, filters, and property detail view.

- **Client Account & Shortlist (`pages/login.html`)**
  - Local Sign In and Create Account flows with validation, password toggles, and one-click demo client sign-in (*Ananya Mehta*, Mumbai).
  - Authenticated dashboard displaying saved properties and submitted site visit / contact inquiries (`AR-XXXXXX` reference IDs).

- **Practice & Regional Studios (`pages/about.html`, `pages/contact.html`)**
  - Advisory overview, title & technical check methodology, and regional partner directory.
  - Mumbai, New Delhi, and Bengaluru studio desks and a validated contact/valuation inquiry form supporting `?intent=Valuation` deep links.

---

## Pages Overview

| Page | Path | Purpose |
| :--- | :--- | :--- |
| **Home** | `index.html` | Hero search, portfolio metrics, collection tabs, and Indian market cards |
| **Properties** | `pages/properties.html` | Keyword search, multi-criteria filtering, sorting, active chips, and saved view |
| **Add Property** | `pages/add-property.html` | Validated listing form, live card preview, and custom listing persistence |
| **Property Details** | `pages/property.html?id=<id>` | Lightbox gallery, Indian title/tax specs, EMI estimator, and site visit form |
| **About** | `pages/about.html` | Advisory overview, methodology, and senior partner profiles |
| **Contact** | `pages/contact.html` | Indian studio offices and validated inquiry / valuation form |
| **Login / Account** | `pages/login.html` | Sign in, registration, saved shortlist, and inquiry log |

---

## Indian Portfolio & Markets

The dataset (`js/data.js`) ships with **12 Indian listings** spanning **₹8.90 Cr to ₹42.50 Cr** across **4 property types** (`Bungalow`, `Villa`, `Apartment`, `Penthouse`) and **6 Indian markets**:

| Market | Featured Neighbourhoods | Price Band | Property Focus |
| :--- | :--- | :--- | :--- |
| **Mumbai** | Worli · Bandra West · Carmichael Rd | ₹19.50 Cr – ₹42.50 Cr | Sea-facing sky penthouses, full-floor apartments, and low-density Pali Hill residences |
| **New Delhi** | Jor Bagh · Vasant Vihar | ₹26.50 Cr – ₹38.00 Cr | Freehold South Delhi bungalows and park-facing residences near Lodhi Gardens |
| **Bengaluru** | Sadashivanagar · Indiranagar | ₹9.60 Cr – ₹14.80 Cr | A-Khata courtyard houses and tree-lined residential bungalows |
| **Goa** | Assagao · Siolim | ₹8.90 Cr – ₹12.50 Cr | Restored Indo-Portuguese veranda homes and walled North Goa pool villas |
| **Alibaug** | Mandwa · Sasawane | ₹16.20 Cr | NA freehold weekend pool villas minutes from the Mandwa Ro-Ro terminal |
| **Hyderabad** | Jubilee Hills · Banjara Hills | ₹9.20 Cr – ₹17.50 Cr | Elevated Tandur limestone residences and private pool villas |

### Active Listings Summary

| Residence | City & Neighbourhood | Type | Area | Rate / sq ft | Price | Ownership |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Worli Sea Face Sky Penthouse** | Mumbai · Worli | Penthouse | 4,280 sq ft | ₹99,299 | ₹42.50 Cr | Freehold Co-op Society |
| **Vasant Vihar Independent Bungalow** | New Delhi · Vasant Vihar | Bungalow | 5,200 sq ft | ₹73,077 | ₹38.00 Cr | Freehold Bungalow |
| **Carmichael Road Full-Floor Residence** | Mumbai · Carmichael Road | Apartment | 3,350 sq ft | ₹85,075 | ₹28.50 Cr | Freehold Co-op Society |
| **Jor Bagh Park-Facing Residence** | New Delhi · Jor Bagh | Bungalow | 3,850 sq ft | ₹68,831 | ₹26.50 Cr | Freehold |
| **Pali Hill Boutique Floor** | Mumbai · Bandra West | Apartment | 2,450 sq ft | ₹79,592 | ₹19.50 Cr | Freehold Co-op Society |
| **Jubilee Hills Limestone Villa** | Hyderabad · Jubilee Hills | Villa | 4,650 sq ft | ₹37,634 | ₹17.50 Cr | Freehold |
| **Mandwa Teak & Pool Villa** | Alibaug · Mandwa | Villa | 4,100 sq ft | ₹39,512 | ₹16.20 Cr | Freehold NA Plot |
| **Sadashivanagar Courtyard House** | Bengaluru · Sadashivanagar | Bungalow | 3,920 sq ft | ₹37,755 | ₹14.80 Cr | Freehold (A-Khata) |
| **Assagao Palm Courtyard Villa** | Goa · Assagao | Villa | 3,640 sq ft | ₹34,341 | ₹12.50 Cr | Freehold Villa |
| **Indiranagar Timber-Louver Residence** | Bengaluru · Indiranagar | Bungalow | 3,150 sq ft | ₹30,476 | ₹9.60 Cr | Freehold (A-Khata) |
| **Banjara Hills Terrace Villa** | Hyderabad · Banjara Hills | Villa | 3,450 sq ft | ₹26,667 | ₹9.20 Cr | Freehold |
| **Siolim Heritage Veranda Bungalow** | Goa · Siolim | Villa | 2,880 sq ft | ₹30,903 | ₹8.90 Cr | Freehold |

---

## Regional Studios & Partners

| Desk | Partner | Studio Address | Contact |
| :--- | :--- | :--- | :--- |
| **Mumbai & Konkan Coast** | Meera Deshmukh | 18 Rampart Row, Kala Ghoda, Fort, Mumbai 400001 | `+91 22 4890 2140` · `mumbai@aanganrealty.in` |
| **Delhi NCR** | Rohan Kapur | 44B Khan Market, Middle Lane, New Delhi 110003 | `+91 11 4652 8810` · `delhi@aanganrealty.in` |
| **South India & Goa** | Kavitha Nair | 14 Walton Road, Off Lavelle Road, Bengaluru 560001 | `+91 80 4123 7790` · `bengaluru@aanganrealty.in` |

---

## Project Structure

```text
Aangan/
├── index.html                    # Main landing page & ?page= entry router
├── README.md                     # Project documentation
├── assets/
│   └── images/                   # 19 locally bundled photographs (.jpg; 17 used in active listings)
├── css/
│   └── styles.css                # Design tokens, typography, layout & responsive rules
├── js/
│   ├── data.js                   # 12 Indian properties, 6 markets, 3 partners & 3 Indian offices
│   ├── storage.js                # localStorage persistence (favourites, auth, inquiries)
│   ├── components.js             # Path-aware header, footer, property cards, drawer & toasts
│   ├── home.js                   # Hero search, collection tabs, markets grid & stats
│   ├── properties.js             # Catalog filtering, sorting, chips & URL query sync
│   ├── add-property.js           # Add property form validation, live preview & persistence
│   ├── property-detail.js        # Gallery lightbox, EMI calculator & site visit form
│   ├── about.js                  # Senior partner directory rendering
│   ├── contact.js                # Indian studio offices & validated contact/valuation form
│   └── auth.js                   # Sign in, registration & client shortlist dashboard
└── pages/
    ├── properties.html           # Filterable & sortable property catalog
    ├── add-property.html         # Validated Add Property form & live card preview
    ├── property.html             # Individual property details & EMI calculator
    ├── about.html                # Advisory overview & partners
    ├── contact.html              # Studios & inquiry form
    └── login.html                # Client portal & saved shortlist
```

---

## Getting Started

All assets are stored locally and scripts use standard `<script defer>` tags (no bundler, Node runtime, or ES-module server required).

### Option 1: Open Directly
1. Clone the repository:
   ```bash
   git clone https://github.com/Xiao-Harsh/Aangan.git
   cd Aangan
   ```
2. Open `index.html` directly in Chrome, Edge, Firefox, or Safari.

### Option 2: Run a Local Static Server
```bash
# Using Python 3
python -m http.server 8000
```
Or with Node.js:
```bash
npx serve .
```
Then open `http://localhost:8000/index.html`.

---

## Demo Client Access & Persistence

- **One-Click Demo Login:** On `pages/login.html`, click **Continue With Demo Client** or sign in manually with:
  - **Email:** `ananya.mehta@aanganclient.in`
  - **Password:** `AanganDemo2026`
  - **Primary Market:** `Mumbai`
- **Local Registration:** Create a new local account anytime via the **Create Account** tab (requires a valid email, a preferred Indian market, and an 8+ character password).
- **Client-Side Storage Keys:** All user state is persisted in `localStorage` via `js/storage.js` (with an automatic in-memory fallback if storage is restricted):
  - `Aangan_favorites_v1` — Saved property IDs
  - `Aangan_users_v1` — Registered accounts + seeded demo client
  - `Aangan_session_v1` — Active signed-in session
  - `Aangan_inquiries_v1` — Site visit & contact submissions (up to 25 most recent)
  - `Aangan_newsletter_v1` — Footer listing alert subscriptions
  - `Aangan_custom_properties_v1` — User-submitted property listings

---

## Architecture & Design System

- **Modular Vanilla JavaScript:** Uses an IIFE module pattern under `window.EstReal` (`data`, `storage`, `ui`), keeping zero runtime dependencies and no build step. `js/data.js` provides `en-IN` currency and area formatting (`formatPrice`, `formatPriceShort`, `formatArea`) and Indian Crore price bucket matching (`matchesPriceBucket`).
- **Path-Aware Components:** `js/components.js` resolves relative asset and page URLs dynamically from `<body data-root="...">` so both `index.html` and `pages/*.html` share the same header, footer, mobile drawer, and card templates.
- **CSS3 Design Tokens (`css/styles.css`):**
  - **Typography:** `Newsreader` (serif headings) paired with `Plus Jakarta Sans` (UI & tabular numerals).
  - **Palette:** Warm stone canvas (`#F8F7F4`), crisp white cards (`#FFFFFF`), charcoal ink (`#171715`), forest green accent (`#2B3A31`), and warm bronze highlights (`#8A6243`).
  - **Responsive & Accessible:** Fluid CSS Grid/Flexbox layouts, `aria-live` regions, keyboard-navigable lightbox, and accessible mobile navigation drawer.
