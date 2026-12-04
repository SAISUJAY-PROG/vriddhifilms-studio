# VriddhiFilms Studio — Project Assignment

Multi-page static website (8 section pages, plus a login page, an owner-only bookings page and a dashboard-only admin page — 11 pages total) for VriddhiFilms Studio (photo & cinema studio, Shivamogga, Karnataka), modelled on the AutoShield Pro reference submission.

## Run it

Just open `index.html` in any browser — no build step, no dependencies, no server needed.

```bash
# or serve locally
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy it (Vercel)

1. Push this folder to GitHub
2. Import the repo at vercel.com/new → Framework: **Other**
3. Build Command: *(empty)* · Output Directory: *(empty)*
4. Deploy — live in ~30 seconds. (`vercel.json` serves all files.)

This assignment's demo is live at https://vriddhifilms-studio.vercel.app/ (admin: https://vriddhifilms-studio.vercel.app/admin.html). The studio's live production site is https://vriddhifilms.netlify.app/

## Files

| File | Size | What it is |
|------|------|-----------|
| `index.html` | ~4 KB | Home page (hero + trust bar) |
| `services.html` | ~5 KB | Services (4 service cards) |
| `albums.html` | ~4 KB | Signature Albums (3 tiers) |
| `gallery.html` | ~4 KB | Gallery (4 sample frames + lightbox) |
| `estimator.html` | ~5 KB | Price Estimator + reference table |
| `why-us.html` | ~4 KB | Why Families Choose Us |
| `reviews.html` | ~5 KB | Client testimonials + Add Your Review form |
| `booking.html` | ~5 KB | Booking form + confirmation |
| `bookings.html` | ~4 KB | Owner-only page: the full bookings table |
| `login.html` | ~6 KB | Login / sign-up page + My Bookings |
| `admin.html` | ~4 KB | Admin login + owner dashboard (stats, search, bookings) |
| `auth.js` | ~20 KB | Supabase Auth: sign up, sign in, bookings, reviews |
| `owner.js` | ~10 KB | Admin dashboard + Add Review wiring |
| `supabase-config.js` | ~1 KB | Your Supabase Project URL + anon key — edit this |
| `style.css` | ~12 KB | All styling (warm dark theme, responsive) |
| `script.js` | ~9 KB | Estimator, booking, lightbox, nav |
| `vercel.json` | 60 B | Deployment config |
| `client-requirements/CLIENT_REQUIREMENTS.md` | ~6 KB | Client requirements + acceptance criteria |
| `TEST_CASE_REPORT.md` | ~17 KB | 95 test cases, all passed |
| `TEST_CASES_20.md` | ~7 KB | 20 test cases (short version), all passed |
| `PROMPT_RECORD.md` | ~25 KB | Step-by-step prompt history |
| `PROJECT_OVERVIEW.md` | ~22 KB | Full project report |

Every file is under 25 KB.

## Supabase backend (login + bookings)

The site has a login page (`login.html`) backed by Supabase Auth. Bookings require an account and are saved to a Postgres `bookings` table. The owner account can see the full bookings table on the website itself (`bookings.html` — the "Bookings" menu link appears only when the owner is signed in; everyone else sees a gate message, and a Row Level Security policy enforces it in the database). There is also a dedicated Admin Login (`admin.html`, linked in every footer) with a dashboard — booking stats, search and the full table; customer accounts are turned away. Visitors can post their own review on the reviews page. See `SUPABASE_SETUP.md` — create a free project at supabase.com, run `supabase-schema.sql`, and paste your Project URL + anon key into `supabase-config.js`. Until then, the site works exactly as before (booking confirms locally) and the login page shows a setup notice.

## Links

- Developer — Sai Sujay P: https://www.linkedin.com/in/saisujay-p/ · https://github.com/SAISUJAY-PROG
- Client — Harisha (Harish V): https://www.linkedin.com/in/harish-v-b68223452/
- Studio Instagram: https://www.instagram.com/vriddhifilms/
