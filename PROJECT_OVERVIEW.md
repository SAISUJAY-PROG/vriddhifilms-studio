# PROJECT OVERVIEW
## VriddhiFilms Studio – Wedding & Event Photography Website

---

**Project Name:** VriddhiFilms Studio
**Version:** 1.0
**Demo URL (this assignment):** https://vriddhifilms-studio.vercel.app/ (admin: https://vriddhifilms-studio.vercel.app/admin.html)
**Client live site:** https://vriddhifilms.netlify.app/
**Delivery Date:** 1 December 2026
**Type:** Static Responsive Web Application
**Tech Stack:** HTML5 · CSS3 · Vanilla JavaScript · Vercel

---

## PROJECT TEAM & LINKS

| Role | Name | Link |
|------|------|------|
| Developer (Student) | Sai Sujay P | LinkedIn: https://www.linkedin.com/in/saisujay-p/ |
| Developer GitHub | Sai Sujay P | GitHub: https://github.com/SAISUJAY-PROG |
| Client (Founder, VriddhiFilms Studio) | Harisha (Harish V) | LinkedIn: https://www.linkedin.com/in/harish-v-b68223452/ |
| Client Studio | VriddhiFilms Studio, Shivamogga | Instagram: https://www.instagram.com/vriddhifilms/ |

---

## 1. EXECUTIVE SUMMARY

VriddhiFilms Studio is a fully responsive, multi-page website (8 section pages, plus login, owner bookings and a dashboard-only admin — 11 pages total) built for a photo & cinema studio in Shivamogga, Karnataka. It works as a complete digital storefront — showcasing four services (traditional wedding, pre-wedding, Seemantha baby shower, Gruhapravesha house warming), three signature album tiers, an interactive package price estimator, real-work gallery, client testimonials, and a booking portal with confirmation.

The site is built with pure HTML/CSS/JavaScript (no frameworks, no build tools), making it ultra-lightweight, fast-loading, and deployable instantly to Vercel via GitHub — the same pattern as the reference project this submission is modelled on.

---

## 2. PROJECT STRUCTURE

```
vriddhifilms-studio/
│
├── index.html              ← Home page (hero + trust bar)
├── services.html           ← Services (4 service cards)
├── albums.html             ← Signature Albums (3 tiers)
├── gallery.html            ← Gallery (4 sample frames + lightbox)
├── estimator.html          ← Price Estimator + reference table
├── why-us.html             ← Why Families Choose Us
├── reviews.html            ← Client testimonials
├── booking.html            ← Booking form + confirmation
├── bookings.html           ← Owner-only page: the full bookings table
├── login.html              ← Login / sign-up page + My Bookings
├── auth.js                 ← Supabase Auth: sign up, sign in, bookings
├── supabase-config.js      ← Supabase Project URL + anon key (edit this)
├── supabase-schema.sql     ← bookings table + Row Level Security
├── SUPABASE_SETUP.md       ← Supabase setup guide (5 minutes)
├── style.css               ← All styling — warm dark theme, responsive
├── script.js               ← All interactivity & logic
├── vercel.json             ← Vercel deployment configuration
├── README.md               ← Run & deploy instructions
│
├── client-requirements/
│   └── CLIENT_REQUIREMENTS.md  ← Functional & non-functional requirements
├── TEST_CASE_REPORT.md     ← 95 test cases across 8 modules
├── TEST_CASES_20.md        ← 20 test cases (short version)
├── PROMPT_RECORD.md        ← Step-by-step AI prompt history
├── PROJECT_OVERVIEW.md     ← This document
│
└── Submission zips (6 separate zips, not one combined zip):
    ├── VriddhiFilms-Studio-Website.zip ← Website code (8 pages: home→booking, style.css, script.js, vercel.json)
    ├── VriddhiFilms-Studio-Client-Requirements.zip ← Extra client-requirement file (client-requirements/CLIENT_REQUIREMENTS.md)
    ├── VriddhiFilms-Studio-Reports.zip ← PROJECT_OVERVIEW.md + TEST_CASE_REPORT.md
    ├── VriddhiFilms-Studio-Prompt-Record.zip ← PROMPT_RECORD.md
    ├── VriddhiFilms-Studio-Test-Cases.zip ← TEST_CASES_20.md (20 test cases)
    └── VriddhiFilms-Studio-Supabase-Backend.zip ← login.html + admin.html + bookings.html + auth.js + owner.js + supabase-config.js + supabase-schema.sql + SUPABASE_SETUP.md + README.md (unzip together with the Website zip — one site)
```

**Total codebase:** ~104 KB of code (11 pages + `auth.js` + `owner.js` + `supabase-config.js` + `style.css` + `script.js` + `vercel.json`) and ~195 KB for the whole submission including docs — zero dependencies, no npm, no build step.
**File-size rule:** every file in this submission is under 25 KB. The submission is delivered as 6 separate zips, each under 25 KB (same as the reference submission's multi-zip format).

---

## 3. WEBSITE ARCHITECTURE

The site is 9 separate pages — one per box below — sharing one navbar, one footer, one stylesheet and one script. The navbar links to every page; "Select Plan" / "Get Quote" buttons are real links to `booking.html?plan=…`, which pre-fills the event field. The login page is a 10th page; the owner's Bookings page (`bookings.html`) shows the full bookings table when the owner account is signed in (its navbar link only appears for the owner), and the Admin Login page (`admin.html`, linked in every footer) gives the owner a dashboard with booking stats, search and the same table — customer accounts are turned away. Visitors can also post their own review on the reviews page (star rating; stored in Supabase when the `reviews` table exists, else in the browser). Each page runs only the JavaScript its own elements need (the script guards every feature by element presence).

```
┌─────────────────────────────────────────────────────────┐
│  NAVBAR (fixed, scroll-aware, mobile hamburger)          │
├─────────────────────────────────────────────────────────┤
│  HERO SECTION                                            │
│  • Full-screen wedding photo                             │
│  • Animated headline + gold accent text                  │
│  • 2 CTA buttons + live stats strip                      │
├─────────────────────────────────────────────────────────┤
│  TRUST BAR                                               │
│  • 8+ Years · 4K Cinema · Drone · Teaser · Albums        │
├─────────────────────────────────────────────────────────┤
│  SERVICES (4-card grid)                                  │
│  • Wedding ₹65,000 · Pre-Wedding ₹25,000                 │
│  • Seemantha ₹15,000 · Gruhapravesha ₹15,000             │
├─────────────────────────────────────────────────────────┤
│  SIGNATURE ALBUMS (dark section)                         │
│  • Silver ₹35,000 · Gold ₹65,000 · Platinum ₹1,10,000    │
├─────────────────────────────────────────────────────────┤
│  GALLERY (4-image grid + lightbox)                       │
├─────────────────────────────────────────────────────────┤
│  PRICE ESTIMATOR (dark section)                          │
│  • Event × package → live price + 18% GST                │
│  • Add-ons: drone, extra hours, teaser                   │
│  • 3-row package reference table                         │
├─────────────────────────────────────────────────────────┤
│  WHY CHOOSE US (4 image cards)                           │
├─────────────────────────────────────────────────────────┤
│  TESTIMONIALS (3 review cards)                           │
├─────────────────────────────────────────────────────────┤
│  BOOKING PORTAL                                          │
│  • 10-field form with validation                         │
│  • Confirmation screen + reference number                │
├─────────────────────────────────────────────────────────┤
│  FOOTER                                                  │
│  • Studio · Contact · Project links (LinkedIn/GitHub)    │
└─────────────────────────────────────────────────────────┘
```

### Supabase backend (login + bookings)

The site has a real backend on Supabase — no server code, no build step:

| Piece | File | What it does |
|-------|------|--------------|
| Config | `supabase-config.js` | Project URL + anon key (the only file you edit) |
| Auth logic | `auth.js` | Sign up (with full name) / sign in / sign out, session check, save + list bookings |
| Login page | `login.html` | Sign-in / create-account form (name asked on sign-up), My Bookings list, log out |
| Database | `supabase-schema.sql` | `bookings` table + Row Level Security policies |
| Setup guide | `SUPABASE_SETUP.md` | Create the free project, run the SQL, paste the keys (5 minutes) |

**Auth flow:** sign up (full name + email + password — the name is stored in the user's profile) → the account is created but the user is NOT logged straight in: the form returns to the sign-in page with "Account created! Please sign in" → sign in with email + password (the name field is there too, optional — typing a name at sign-in updates the profile name) returns a session (stored in the browser) → booking inserts a row with `user_id` = that user → Row Level Security means a user can only insert and read their own rows, even though the anon key is public. Booking a date requires an account: guests are sent to `login.html` and their filled form is restored afterwards. The live project is configured (see `supabase-config.js`) — booking saves to Supabase and the login page shows no setup warning. The login page also has **Forgot password?** (Supabase emails a reset link that returns to the login page to set a new password) and a **Continue with Google** button (Supabase Google OAuth — it needs the Google provider switched on in the Supabase dashboard with Google Cloud credentials, see `SUPABASE_SETUP.md`; until then the button explains it is not switched on yet). Both flows return to `login.html`, which must be in the project's redirect allowlist (Authentication → URL Configuration).

**WhatsApp:** after a booking is confirmed, the confirmation shows a "Send booking details on WhatsApp" button. It opens WhatsApp with the booking details pre-filled (ref, name, phone, event, date, slot, place, guests, notes) addressed to the owner's WhatsApp number **+91 97432 74513** — the customer taps it and sends it from their own WhatsApp, so the details (including pre-wedding shoots) reach Harisha directly. Every booking is also stored in the Supabase `bookings` table. Fully automatic sending (no tap needed) would need the WhatsApp Business API and the studio's Business account — see §13.

**Owner bookings page:** `bookings.html` shows the full bookings table on the website itself — every booking (ref, name, phone, email, event, date, slot, place, guests, notes, booked-on), newest first, with a total count. It is owner-only: the "Bookings" navbar link appears only when the owner account is signed in, and everyone else sees a "studio owner only" message. The real lock is a Row Level Security policy ("Owner can view all bookings") that lets only the owner account read every row — customers still only ever see their own bookings, and the table is never exposed publicly. The owner email(s) are listed in `ADMIN_EMAILS` in `supabase-config.js` and in the policy in `supabase-schema.sql`; add the studio owner's email to both to give them access.

---

## 4. TECHNOLOGY STACK

### Frontend
| Technology | Version | Usage |
|-----------|---------|-------|
| HTML5 | — | Semantic markup, forms, accessibility |
| CSS3 | — | Custom properties, Grid, Flexbox, animations |
| JavaScript | ES6+ | DOM manipulation, event handling, calculations |
| Google Fonts | CDN | Playfair Display (headings), Inter (body) |
| Unsplash CDN | — | All 13 wedding & photography images |
| Supabase JS | CDN v2 | Auth client (`@supabase/supabase-js@2`) |
| Supabase Auth | Cloud | Email + password + full name sign up / sign in / sessions |
| Supabase Postgres | Cloud | `bookings` table + Row Level Security |

### DevOps & Hosting
| Tool | Usage |
|------|-------|
| Git | Version control |
| GitHub | Remote repository hosting (SAISUJAY-PROG) |
| Vercel | Static site deployment (CDN edge) |
| Netlify | Live production site (vriddhifilms.netlify.app) |

### No dependencies:
- ❌ No React / Vue / Angular
- ❌ No jQuery
- ❌ No Bootstrap / Tailwind
- ❌ No Node.js / npm
- ✅ Supabase backend (Auth + Postgres) — no server code of our own
- ✅ Zero build step — open `index.html` and it works

---

## 5. KEY FEATURES

### 5.1 Responsive Design
- **Mobile First** — layouts designed for 320px upward
- **Breakpoints:** 768px · 1024px
- **CSS Grid** auto-adapts from 1 → 2 → 3 → 4 columns
- **Hamburger navigation** at ≤768px

### 5.2 Warm Dark Theme Design System
```css
--bg:    #120d0a   /* Primary background (warm brown-black) */
--bg2:   #1a130e   /* Section alternating bg */
--card:  #211812   /* Card backgrounds */
--gold:  #e2a63d   /* Gold accent — buttons, prices */
--gold2: #f4cd7d   /* Gradient highlight */
--txt:   #f5efe6   /* Primary text */
--mut:   #c9b8a6   /* Secondary text */
```

### 5.3 Interactive Price Estimator
**Logic overview:**
```
Total = (Package Base × Event Multiplier) + Add-ons, then + 18% GST

Event multipliers:
  Wedding → 1.0x   Pre-Wedding → 0.6x   Seemantha → 0.5x
  Gruhapravesha → 0.5x   Naming / Birthday → 0.4x

Package base:
  Silver ₹35,000 · Gold ₹65,000 · Platinum Royal ₹1,10,000

Add-ons:
  4K Drone ₹8,000 · Pre-Wedding Shoot ₹12,000
  Same-Day Teaser ₹5,000 · Extra Hour ₹3,000/hour
```

### 5.4 Booking Form
- HTML5 native validation (`required`, `type="email"`, `type="tel"`, `type="date"`)
- Minimum date = tomorrow (enforced via JS on load)
- Event dropdown has `<optgroup>` logical groupings (Ceremonies / Packages)
- "Select Plan" buttons on service & album cards pre-fill the event field
- On submit: hides form, shows success card with name + event + date + slot
- Reference: `VF-` + last 6 digits of `Date.now()`
- "Book Another Date" resets form state

### 5.5 Scroll Animations
- `IntersectionObserver` watches all `.rv` cards
- Triggers `opacity: 0 → 1` and `translateY(28px → 0)` on viewport entry
- Unobserves after animation (performance-safe)
- Gallery lightbox with click-to-enlarge + `Esc` to close

---

## 6. IMAGE MANIFEST

All images sourced from **Unsplash (free licence)** — real wedding & photography photos, verified live (HTTP 200) and visually checked on 1 December 2026:

| Section | Unsplash Photo ID | Description |
|---------|-------------|-------------|
| Hero | photo-1519741497674-611481863552 | Bride with bouquet, sun flare |
| Wedding service | photo-1511285560929-80b456fea0bc | Couple with balloons by pool |
| Pre-Wedding service | photo-1537633552985-df8429e8048b | Beach couple, veil in wind |
| Seemantha service | photo-1529636798458-92182e662485 | Floral wedding arch |
| Gruhapravesha service | photo-1519225421980-715cb0215aed | Decorated feast table |
| Gallery 1 | photo-1583939003579-730e3918a45a | Couple with bridesmaids |
| Gallery 2 | photo-1606216794074-735e91aa2c92 | Couple under palm trees |
| Gallery 3 | photo-1523438885200-e635ba2c371e | Ceremony gazebo |
| Gallery 4 | photo-1469371670807-013ccf25f16a | Wedding aisle flowers |
| Why Us 1 | photo-1471341971476-ae15ff5dd4ea | Photo studio lighting |
| Why Us 2 | photo-1516035069371-29a1b244cc32 | Professional camera |
| Why Us 3 | photo-1606800052052-a08af7148866 | Wedding rings close-up |
| Why Us 4 | photo-1587271636175-90d58cdad458 | Indian mandap ceremony |

Base URL pattern: `https://images.unsplash.com/<id>?w=600&q=80&auto=format&fit=crop` (hero uses `w=1920`).

---

## 7. SERVICES & PRICING

| Service | Starting Price | Target Customer |
|---------|---------------|-----------------|
| Traditional Wedding | ₹65,000 | Full Vedic wedding + reception |
| Pre-Wedding Shoot | ₹25,000 | Couples, Western Ghats / coast |
| Seemantha (Baby Shower) | ₹15,000 | Expecting mothers & families |
| Gruhapravesha (House Warming) | ₹15,000 | New-home blessings |

*Note on pricing: the three album tiers (Silver / Gold / Platinum Royal) are the studio's real prices from its own records. The four service starting prices above, the estimator's event multipliers, add-on prices and 18% GST are indicative assignment figures for the estimator — the final quote is confirmed with the studio on WhatsApp, as the site itself says.*

---

## 8. SIGNATURE ALBUM TIERS

| Tier | Price | Coverage | Target |
|------|-------|----------|--------|
| Silver | ₹35,000 | 6 hrs, 300+ photos, 30-page book | Essential celebrations |
| Gold | ₹65,000 | 2 days, 500+ photos, 4K film, 50-page album | Multi-day weddings (most popular) |
| Platinum Royal | ₹1,10,000 | Full team + drone + pre-wedding, 2 albums | Royal weddings |

---

## 9. DEPLOYMENT CONFIGURATION

### vercel.json (final)
```json
{"builds": [{"src": "**", "use": "@vercel/static"}], "version": 2}
```

**Key point:** `"src": "**"` serves every file (HTML, CSS, JS). Restricting the build source to `index.html` alone would leave `style.css` and `script.js` out of the deployment and render an unstyled page. Each page file (`services.html`, `albums.html`, …) is served directly at its own URL — no rewrite rules are needed.

### Deployment Steps
1. Create a new GitHub repo (e.g. `SAISUJAY-PROG/vriddhifilms-studio`) and push this folder to it (branch: `main`) — no such repo exists yet, so this step creates it
2. Import repository at vercel.com/new
3. Framework: **Other** (no build framework)
4. Build Command: *(empty)*
5. Output Directory: *(empty)*
6. Click Deploy → Live in ~30 seconds

---

## 10. BUSINESS INFORMATION (Real — VriddhiFilms Studio)

| Field | Value |
|-------|-------|
| Business Name | VriddhiFilms Studio |
| Tagline | "Framing Emotions, Crafting Timeless Stories" |
| Founder | Harisha — Founder & Lead Cinematographer |
| Address | Kuvempu Road, Mission Compound, Shivamogga, Karnataka 577201 |
| Phone | +91 97432 74513 · +91 86180 97043 |
| WhatsApp | +91 97432 74513 |
| Instagram | @vriddhifilms — https://www.instagram.com/vriddhifilms/ |
| Hours | Monday – Sunday: 9:00 AM – 9:00 PM |
| Experience | 8+ years · 100+ weddings · 15+ districts · 50+ 5-star families |

---

## 11. HOW TO CUSTOMIZE

### Change Colors
Edit `:root` variables in `style.css`:
```css
:root {
  --gold: #e2a63d;   /* Change to your brand color */
  --bg:   #120d0a;   /* Change background */
}
```

### Change Prices
Search `₹35,000`, `₹65,000`, `₹1,10,000` in `services.html`, `albums.html` and `estimator.html` and the base values in `script.js` (`estimate()`), and update both.

### Change Images
Replace Unsplash URLs in the page files (`index.html`, `services.html`, `albums.html`, `gallery.html`, `why-us.html`) with your own hosted images:
```html
<img src="YOUR_IMAGE_URL_HERE" alt="description" />
```

### Change Business Info
Search for phone/address/Instagram strings in the page files — the footer is shared across every page, so updating one updates the pattern for all.

### Add Real Form Submission
In `script.js`, replace the booking `submit` handler's confirmation block with a `fetch()` POST to a backend API or a form service (Formspree, EmailJS, etc.)

---

## 12. KNOWN LIMITATIONS

| # | Limitation | Workaround |
|---|------------|-----------|
| 1 | Form data is not stored (no backend) | Integrate Formspree / EmailJS |
| 2 | Images depend on Unsplash CDN uptime | Host images locally or on Cloudinary |
| 3 | No real-time date availability check | Integrate Google Calendar API |
| 4 | Estimator prices are estimates only | Confirm final quote on WhatsApp |
| 5 | No payment gateway | Integrate Razorpay / Stripe for advances |

---

## 13. FUTURE ENHANCEMENTS

- [ ] Real date-availability calendar
- [x] Booking details to the owner's WhatsApp — a "Send booking details on WhatsApp" button on the booking confirmation opens a pre-filled message to +91 97432 74513 (works for every booking, including pre-wedding shoots)
- [ ] Fully automatic WhatsApp confirmation (WhatsApp Business API — needs the studio's Business account, no tap from the customer)
- [x] Admin bookings page on the website (`bookings.html` — owner-only, shows the full bookings table from Supabase)
- [x] Admin login + dashboard (`admin.html` — owner-only sign-in with name field, booking stats, search)
- [x] Add Your Review form on the reviews page (star rating, Supabase `reviews` table + browser fallback); admin dashboard lists visitor reviews
- [ ] Client login / gallery delivery portal
- [ ] Google Maps embed for studio directions
- [ ] Kannada language toggle
- [ ] SEO meta tags + Open Graph cards
- [ ] Instagram feed embed (@vriddhifilms)

---

*Project Overview — VriddhiFilms Studio v1.0 — 1 December 2026*
*Developer: Sai Sujay P — https://www.linkedin.com/in/saisujay-p/ · https://github.com/SAISUJAY-PROG*
*Client: Harisha — https://www.linkedin.com/in/harish-v-b68223452/*
