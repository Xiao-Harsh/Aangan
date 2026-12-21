# Aangan & Co.

A static multi-page Indian residential real estate website built with **HTML5**, **CSS3**, and **vanilla JavaScript** — zero dependencies or build step.

## Quick Start

- **Open directly:** Open `index.html` in any browser.
- **Local server:** Run `python -m http.server 8000` and open `http://localhost:8000`.

## Demo Login

On `pages/login.html`, click **Continue With Demo Client** or enter:
- **Email:** `ananya.mehta@aanganclient.in`
- **Password:** `AanganDemo2026`

## Pages

| Page | Path | Purpose |
| :--- | :--- | :--- |
| **Home** | `index.html` | Hero search, collection tabs, and city overview |
| **Properties** | `pages/properties.html` | Search, multi-filter (`₹ Cr`), sort, and Saved shortlist |
| **Property Details** | `pages/property.html` | Photo lightbox, specs, EMI calculator, and site visit form |
| **Add Property** | `pages/add-property.html` | Create listings with live preview (saved in browser) |
| **About** | `pages/about.html` | Advisory overview and regional partners |
| **Contact** | `pages/contact.html` | Studio offices and inquiry / valuation form |
| **Account** | `pages/login.html` | Sign in, register, saved homes, and inquiry log |

## Recent Improvements

- **Mobile Navigation:** Scrollable mobile drawer that auto-closes on link click, desktop resize, or back/forward navigation.
- **Add Property Preview:** Isolated preview card so clicking it won't affect your saved shortlist or navigate away; smooth scroll to publish confirmation.
- **Forms & Validation:** Clears stale success banners on re-submit, clears inline errors while typing, resets password fields on auth change, and uses local dates for visit booking.
- **Gallery & Responsive Layout:** Fixed thumbnail alignment, mobile caption/lightbox wrapping, price wrapping, and newsletter input overflow.
- **Storage & Accessibility:** Added safeguards for malformed `localStorage` data and proper ARIA tab attributes on Home collection tabs.

## Structure

```text
├── index.html          # Home page & ?page= router
├── css/styles.css      # Design system & responsive styles
├── assets/images/      # Local .jpg property photos
├── js/                 # Data, localStorage persistence & page scripts
└── pages/              # Sub-pages (properties, property, add-property, about, contact, login)
```
