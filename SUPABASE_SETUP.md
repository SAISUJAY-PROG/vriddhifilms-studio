# Supabase Backend — Setup Guide
## VriddhiFilms Studio — login page + bookings database

The website now has a real backend: **Supabase Auth** (email + password login) and a **Postgres `bookings` table** that stores every booking against the logged-in user. The login page is `login.html`; booking a date requires an account.

> **Already done (4 Dec 2026):** the live project "vriddhifilms-studio" (Mumbai, ap-south-1) is created, `supabase-config.js` holds its real URL + anon key, the `bookings` table + RLS are live, and email confirmation is OFF. The steps below are kept as a record of how it was set up — no action needed.

---

## 1. Create a free Supabase project (5 minutes)

1. Go to https://supabase.com/dashboard and sign in (Google or GitHub is fine).
2. **New project** → name it `vriddhifilms` → set a database password (save it somewhere) → pick the closest region → **Create new project**. Wait ~1 minute for it to start.
3. In the project, open **SQL Editor** → **New query** → paste the whole of `supabase-schema.sql` → **Run**. You should see "Success. No rows returned" — the `bookings` table is now live. (The file ends with a `GRANT … TO authenticated` — tables created by raw SQL get no role grants by default, and without it even signed-in users get "permission denied for table bookings" — and an "Owner can view all bookings" policy that lets the owner account see the full table on the website's Bookings page. Change the owner email in that policy and in `ADMIN_EMAILS` in `supabase-config.js` to your own.)

## 2. Connect the website to your project

1. In Supabase, open **Settings → API**.
2. Copy **Project URL** and the **anon public** key.
3. Open `supabase-config.js` and replace the two placeholders:
   - `SUPABASE_URL` → your Project URL (looks like `https://abcd1234.supabase.co`)
   - `SUPABASE_ANON_KEY` → your anon key (a long `eyJ…` string)
4. Save. That is the only file you need to edit — `auth.js` and `login.html` read it automatically.

> The anon key is safe to ship in a website — it is public by design and Row Level Security still applies. **Never** paste the `service_role` key into the website; it bypasses all security rules.

## 3. Email confirmation (important for the demo)

By default Supabase sends a confirmation email on sign-up, and login is blocked until the user clicks it. For a class demo, turn it off:

**Authentication → Providers → Email → Confirm email → OFF**, then save.

With it off, a new account can sign in immediately. With it on, the login page tells the user to check their inbox first.

## 4. Forgot password + Google sign-in

The login page has **Forgot password?** (a reset link is emailed; it returns to `login.html` to set a new password) and a **Continue with Google** button. Both return to the login page, so first allow that address:

**Authentication → URL Configuration** → set **Site URL** to your deployed site (this assignment's demo: `https://vriddhifilms-studio.vercel.app`) and add the login page to **Redirect URLs**: `https://vriddhifilms-studio.vercel.app/login.html`. Add the `login.html` address of every other host you use too (e.g. the GitHub Pages mirror) — a reset or Google sign-in started on a host that is not allowlisted falls back to the Site URL.

Forgot password then works with no further setup. Google sign-in additionally needs Google's credentials:

1. In [Google Cloud Console](https://console.cloud.google.com) create a project → **APIs & Services → OAuth consent screen** (External; app name "VriddhiFilms Studio"; your email as support + developer contact) → save.
2. **Credentials → Create credentials → OAuth client ID** → Web application. Under **Authorized redirect URIs** add your Supabase callback: `https://<your-project-ref>.supabase.co/auth/v1/callback` (the Supabase Google provider page shows the exact value). Create it and copy the **Client ID** and **Client secret**.
3. In Supabase: **Authentication → Providers → Google** → enable it, paste the Client ID + Client secret, save.

Until step 3 is done, the Google button shows "Google sign-in is not switched on yet" — email sign-in and forgot password keep working.

## 5. Try it

1. Open `login.html` (or deploy and open `/login.html`).
2. **Create Account** with your email + a password (6+ characters) → you are signed in.
3. **Book Your Date** on the home page — the booking is saved to Supabase.
4. Back on the login page, **My Bookings** lists your booking.
5. In Supabase, **Table Editor → bookings** shows the same row. Sign out and sign in again — your bookings are still there.
6. **Admin:** open `admin.html` (or "Admin Login" in any footer) and sign in with the owner email listed in `ADMIN_EMAILS` in `supabase-config.js` — the dashboard shows booking stats, search and every booking (needs the "Owner can view all bookings" policy from `supabase-schema.sql`).
7. **Reviews:** the reviews page form posts to the `reviews` table (created by `supabase-schema.sql`, public read/post). Until that table exists, reviews are kept in the visitor's browser instead.

## 6. Deploy

Deploy exactly like the rest of the site (see `README.md`): push to GitHub and import on Vercel, or drag the folder onto Netlify Drop. `vercel.json` already serves every file, including `login.html`, `auth.js` and `supabase-config.js`. No server code and no build step.

## How it works

| Piece | File | What it does |
|-------|------|--------------|
| Config | `supabase-config.js` | Project URL + anon key (the only file you edit) |
| Auth logic | `auth.js` | Sign up / sign in / sign out, session check, save + list bookings, reviews |
| Owner tools | `owner.js` + `admin.html` | Admin login, dashboard stats/search/table, Add Review form |
| Login page | `login.html` | Sign-in / create-account form, My Bookings list, log out |
| Database | `supabase-schema.sql` | `bookings` + `reviews` tables + Row Level Security policies |
| Site wiring | `index.html`, `script.js` | Login link in the nav; booking requires login and saves to Supabase |
| Styling | `style.css` | Login box, tabs, bookings list |

**Auth flow:** sign up → Supabase creates the user in `auth.users` → sign in returns a session (stored in the browser) → booking inserts a row with `user_id` = that user → Row Level Security means a user can only insert and read their own rows, even though the anon key is public.

**If something breaks:** the login page and the booking form show the actual error in plain words (wrong password, email not confirmed, bookings table missing, Supabase not configured). The common causes are: placeholders still in `supabase-config.js`, `supabase-schema.sql` not run yet, or email confirmation still switched on.
