# VriddhiFilms Studio — Project Assignment

Single-page static website for VriddhiFilms Studio (photo & cinema studio, Shivamogga, Karnataka), modelled on the AutoShield Pro reference submission.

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

The studio's live production site is https://vriddhifilms.netlify.app/

## Files

| File | Size | What it is |
|------|------|-----------|
| `index.html` | ~17 KB | Complete website |
| `login.html` | ~4 KB | Login / sign-up page + My Bookings |
| `auth.js` | ~8 KB | Supabase Auth: sign up, sign in, bookings |
| `supabase-config.js` | ~1 KB | Your Supabase Project URL + anon key — edit this |
| `style.css` | ~9 KB | All styling (warm dark theme) |
| `script.js` | ~5 KB | Estimator, booking, lightbox, nav |
| `vercel.json` | 60 B | Deployment config |
| `client-requirements/CLIENT_REQUIREMENTS.md` | ~6 KB | Client requirements + acceptance criteria |
| `TEST_CASE_REPORT.md` | ~8 KB | 44 test cases, all passed |
| `PROMPT_RECORD.md` | ~8 KB | Step-by-step prompt history |
| `PROJECT_OVERVIEW.md` | ~14 KB | Full project report |

Every file is under 25 KB.

## Supabase backend (login + bookings)

The site has a login page (`login.html`) backed by Supabase Auth. Bookings require an account and are saved to a Postgres `bookings` table. See `SUPABASE_SETUP.md` — create a free project at supabase.com, run `supabase-schema.sql`, and paste your Project URL + anon key into `supabase-config.js`. Until then, the site works exactly as before (booking confirms locally) and the login page shows a setup notice.

## Links

- Developer — Sai Sujay P: https://www.linkedin.com/in/saisujay-p/ · https://github.com/SAISUJAY-PROG
- Client — Harisha (Harish V): https://www.linkedin.com/in/harish-v-b68223452/
- Studio Instagram: https://www.instagram.com/vriddhifilms/
