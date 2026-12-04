# PROMPT RECORD — STEP BY STEP
## VriddhiFilms Studio – Wedding & Event Photography Website

---

**Project:** VriddhiFilms Studio
**Platform:** Muse (Meta)
**Session Date:** 1 December 2026
**Reference Project:** AutoShield Pro (friend's project — uploaded as replica: `index__1.html`, `PROJECT_OVERVIEW.md`, `PROMPT_RECORD.md`, `TEST_CASE_REPORT.md`)

---

## OVERVIEW

This document records every prompt issued by the user during the development of the VriddhiFilms Studio project assignment, along with the AI's corresponding actions at each step. The project is modelled on the friend's AutoShield Pro submission (same structure: single-page static site + docs + zip), rebuilt for the user's own client, VriddhiFilms Studio, Shivamogga.

---

## STEP-BY-STEP PROMPT RECORD

---

### STEP 1 — Project Assignment Request

**Prompt (User):**
> *"ok now i want to submit my project assignment i have given the replica of my friend project looking at that make my project also and in that add extra folder of client requirement and in report add client linkedin my linkedin and my github my linked in and github: https://www.linkedin.com/in/saisujay-p/ https://github.com/SAISUJAY-PROG and client linked in https://www.linkedin.com/in/harish-v-b68223452/ and give me in zip file each having less than 25kb"*

**AI Actions Taken:**
1. Read the friend's replica files: `PROJECT_OVERVIEW.md`, `PROMPT_RECORD.md`, `TEST_CASE_REPORT.md`, `index__1.html` (AutoShield Pro — auto detailing workshop site)
2. Identified the submission pattern: single-page static site (HTML/CSS/JS) + `CLIENT_REQUIREMENTS.md` + `TEST_CASE_REPORT.md` + `PROMPT_RECORD.md` + `PROJECT_OVERVIEW.md` + zip
3. Pulled the real VriddhiFilms business data from the studio's live project (services, album tiers, prices, reviews, contact details, Instagram @vriddhifilms)
4. Planned the mirror structure for VriddhiFilms Studio with an extra `client-requirements/` folder and the three links (developer LinkedIn + GitHub, client LinkedIn) in the report and footer
5. Set the file-size rule: every file in the zip under 25 KB

---

### STEP 2 — Image Verification

**AI Actions Taken:**
1. Shortlisted 20 Unsplash wedding/photography photo IDs as candidates
2. Checked all 20 with HTTP HEAD — all returned 200
3. Downloaded the 16 planned images and visually inspected them on contact sheets — all confirmed real wedding/photography photos (no AI-looking images)
4. Reassigned two images after inspection: beach couple → pre-wedding service, floral arch → Seemantha service
5. Final image manifest: 13 images (hero + 4 services + 4 gallery + 4 why-choose-us), documented in `PROJECT_OVERVIEW.md` §6

---

### STEP 3 — Website Build

**AI Actions Taken:**
1. Created project directory `vriddhifilms-studio/`
2. Created `index.html` (16,341 bytes) with:
   - Fixed navbar with smooth scroll + mobile hamburger
   - Full-screen hero with Unsplash wedding photo, stats strip (100+ weddings, 15+ districts, 50+ families)
   - Trust bar (8+ Years · 4K Cinema · Drone · Teaser · Albums)
   - 4 service cards (Wedding ₹65,000 · Pre-Wedding ₹25,000 · Seemantha ₹15,000 · Gruhapravesha ₹15,000)
   - 3 album tiers (Silver ₹35,000 · Gold ₹65,000 · Platinum Royal ₹1,10,000)
   - 4-image gallery with lightbox
   - Interactive package price estimator (event × package + add-ons + 18% GST)
   - "Why Choose Us" (4 cards), testimonials (3 real family reviews)
   - 10-field booking form with validation + confirmation + `VF-` reference
   - Footer with studio contact, client LinkedIn, developer LinkedIn + GitHub, live-site link
3. Created `style.css` (8,199 bytes) with:
   - Warm dark theme (brown-black + gold), Playfair Display + Inter fonts
   - CSS Grid layouts, hover lift, scroll-reveal, lightbox, back-to-top
   - Responsive breakpoints at 1024px and 768px
4. Created `script.js` (5,357 bytes) with:
   - Navbar scroll effect, hamburger toggle, active-link tracking
   - Estimator logic (`total = base × multiplier + add-ons, then +18% GST`)
   - Booking validation (min date = tomorrow, email/phone checks), confirmation + reference
   - Gallery lightbox (click + `Esc`), scroll-reveal with `IntersectionObserver` + fallback
   - "Select Plan" buttons pre-fill the booking form
5. Created `vercel.json` (`"src": "**"` so all static files deploy)

---

### STEP 4 — Testing & Fixes

**AI Actions Taken:**
1. HTML parse check (Python) — 0 unclosed tags / errors
2. `node --check script.js` — syntax valid
3. CSS audit — braces balanced (109/109), all 46 HTML classes defined, all 22 JS-referenced ids exist
4. Verified all 13 Unsplash URLs return HTTP 200
5. Ran 32 automated DOM interaction tests in jsdom — first run: 14 passed / 15 failed because the test harness loaded the script without executing it; fixed the harness (added `runScripts: 'dangerously'`), re-ran: **32/32 passed**
6. Fixed a real robustness issue found during testing: guarded the `IntersectionObserver` scroll-reveal with a fallback so older browsers (and test environments) still show content
7. Fixed a documentation error found during verification: `PROJECT_OVERVIEW.md` listed 2 images (estimator side, booking side) that the HTML does not use — removed them from the manifest (13 images, not 16)
8. Verified estimator maths by hand: Gold Wedding + Drone = (₹65,000 × 1.0 + ₹8,000) × 1.18 = ₹86,140 ✅

---

### STEP 5 — Documentation Package

**AI Actions Taken:**
1. Created `PROJECT_OVERVIEW.md` — full overview with Project Team & Links table (developer LinkedIn + GitHub, client LinkedIn), architecture, stack, estimator logic, image manifest, real business info, deployment, limitations
2. Created `client-requirements/CLIENT_REQUIREMENTS.md` — extra folder as requested; functional + non-functional requirements, the client's 7 explicit asks, acceptance criteria, sign-off table
3. Created `TEST_CASE_REPORT.md` — 44 test cases across 8 modules, all passed, with honest method note (jsdom + static checks; no live visual browser run — VM headless Chrome blocked by runtime policy)
4. Created `PROMPT_RECORD.md` — this document
5. Created `README.md` — run & deploy instructions
6. Verified every file is under 25 KB; a single zip of everything is 27,284 bytes, so packaged it as separate zips, each under 25 KB (see Step 6)

---

### STEP 6 — Separate Zips Request

**Prompt (User):**
> *"i have given you 4 zip file of my friend and i also need exactly same with extra client requirement file all ziped not all in one zip file"*

**AI Actions Taken:**
1. Noted the reference submission came as 4 separate zips, not one combined zip
2. Kept the audit fixes applied to the files (test-count 44, pricing note, "Sample Frames" gallery wording)
3. Re-packaged the submission as 4 separate zips, each under 25 KB:
   - `VriddhiFilms-Studio-Website.zip` — website code (index.html, style.css, script.js, vercel.json, README.md)
   - `VriddhiFilms-Studio-Client-Requirements.zip` — the extra client-requirement file (client-requirements/CLIENT_REQUIREMENTS.md)
   - `VriddhiFilms-Studio-Reports.zip` — PROJECT_OVERVIEW.md + TEST_CASE_REPORT.md
   - `VriddhiFilms-Studio-Prompt-Record.zip` — PROMPT_RECORD.md
4. Updated `PROJECT_OVERVIEW.md` §2 (structure + file-size note) to describe the 4-zip delivery
5. Re-ran the 32 DOM tests against the extracted Website zip — all passed; verified all 4 zips (contents, sizes, integrity)

---

### STEP 7 — Extra Zip with 20 Test Cases

**Prompt (User):**
> *"do another zip file with 20 test cases"*

**AI Actions Taken:**
1. Selected the 20 most representative test cases from the verified 44-case report, covering all 8 modules (Navigation 2, Hero 2, Services 2, Albums 2, Estimator 4, Booking 4, Gallery & Responsive 2, Performance & Links 2)
2. Re-verified every case in the 20-case set against the actual site (Gold ribbon, stats, prices, hero CTAs checked in the HTML; estimator and booking cases from the passing jsdom run)
3. Created `TEST_CASES_20.md` — exactly 20 test cases, all passed
4. Packaged it as `VriddhiFilms-Studio-Test-Cases.zip` (under 25 KB) and updated `PROJECT_OVERVIEW.md` §2 to list the 5-zip submission

---

### STEP 8 — Links Added to Test Files

**Prompt (User):**
> *"is github llinked in and website link is there in this"* → *"yes add"*

**AI Actions Taken:**
1. Checked all submission files: GitHub + LinkedIn were already in the website footer, project report, README, client requirements and prompt record; the website link was in every file
2. Found the gap: the two test files (44-case report and 20-case file) had the website link but no GitHub/LinkedIn
3. Added a "Project Links" section (developer LinkedIn + GitHub, live website) to `TEST_CASE_REPORT.md` and `TEST_CASES_20.md`
4. Re-packaged the Reports and Test-Cases zips with the updated files

---

### STEP 9 — Supabase Backend with Login Page

**Prompt (User):**
> *"for that client project create supabase backend with login page"*

**AI Actions Taken:**
1. No Supabase skill, connector or CLI was available, so the backend was built as plain static-site code on the Supabase JS client (CDN v2) — no new tooling needed
2. Created `supabase-config.js` (Project URL + anon key placeholders — the only file the user edits), `auth.js` (sign up / sign in / sign out, session check, save + list bookings, nav link sync), `login.html` (sign-in / create-account form, My Bookings list, log out), `supabase-schema.sql` (`bookings` table + Row Level Security), `SUPABASE_SETUP.md` (5-minute setup: create free project, run the SQL, paste the keys, switch off email confirmation for the demo)
3. Wired login into the site: "Login" link added to the nav (8 links now); booking a date requires an account — guests are sent to `login.html` and their filled form is restored afterwards; logged-in bookings are saved to Supabase and the confirmation says "Saved to your account"; without Supabase configured, the site works exactly as before (local confirmation) and the login page shows a setup notice
4. Fixed two real bugs found while testing: logout / post-login view now updates in place instead of `location.reload()`, and the nav link now refreshes after sign-in/sign-out (plus an `onAuthStateChange` subscription)
5. Ran 20 automated auth tests in jsdom against a mocked Supabase client (in-memory users + bookings) — **20/20 passed** — and re-ran the 32 interaction tests — **32/32 passed**
6. Updated the docs: test report grew to 52 cases (new Module 9, Supabase Auth & Backend), overview gained the backend section + stack entries, README gained a Supabase note
7. Packaged a 6th zip, `VriddhiFilms-Studio-Supabase-Backend.zip` (login page, auth code, config, schema, setup guide), and updated the Website, Reports, Prompt-Record and Test-Cases zips where their contents changed
8. Still to do (needs Sai): create the free Supabase project and paste the URL + anon key into `supabase-config.js` — or hand over Google sign-in so the project can be created in the browser like Netlify was

---

### STEP 10 — GitHub + Netlify Deploy, Lightbox Fix

**Prompt (User):**
> *"connect it to github and upload in netlify"*

**AI Actions Taken:**
1. Set up a local git repo in the project folder (15 files, commit 4c776e5) and connected GitHub with `gh auth login --web` — Sai entered the device code himself
2. Created public repo `SAISUJAY-PROG/vriddhifilms-studio` on GitHub and pushed main
3. Deployed to Netlify as a NEW site imported from GitHub (branch main, no build command, publish directory = repo root) and renamed it to `vriddhifilms-studio` → https://vriddhifilms-studio.netlify.app. The existing client site `vriddhifilms.netlify.app` was not touched. Netlify created the new site Private by default (401 to visitors); Sai chose to make it Public and visibility was changed at 10:36 IST — home + login pages verified loading without sign-in (HTTP 200)
4. **Lightbox bug (found by Sai on the live site):** the gallery lightbox opened on page load showing a broken image and the text "Gallery photo enlarged". Root cause: `.lb{display:flex}` in `style.css` overrides the browser's `[hidden]{display:none}` rule, so the overlay was always visible. Fixed with `.lb[hidden]{display:none}`; verified in jsdom with the real stylesheet (display:none on load, flex on click, none after Esc) and 32/32 interaction + 20/20 auth tests still pass. The earlier tests only checked the `hidden` attribute, not the computed style — that is why it slipped through. Fix committed (69c40f5) and pushed; Netlify redeploys automatically

---

### STEP 11 — Section Title Bars Restyled

**Prompt (User):**
> *"maKe the title bars more something good"*

**AI Actions Taken:**
1. Every section title now has a premium "title bar" treatment: a small gold uppercase kicker above the heading (What We Do / Heirloom Albums / Our Style / Plan & Price / Why Us / Kind Words / Reserve Your Date, plus Member Access on the login page), the key word of each heading in gold italic Playfair, and a short gold divider line under the heading
2. CSS added in `style.css`: `.kick` (gold, letter-spaced, uppercase), `.section h2 i` (gold italic), `.section h2::after` (64px gold gradient divider) — no new dependencies, same warm dark theme
3. Verified: 8 kickers + 8 italic headings present, all 53 classes defined in CSS, braces 125/125, ids 35/35; 32/32 interaction + 20/20 auth tests still pass. Committed and pushed to GitHub; Netlify redeploys automatically

---

### STEP 12 — Split Into 8 Separate Pages

**Prompt (User):**
> *"make 8 separate pages"*

**AI Actions Taken:**
1. The single-page site was split into 8 pages, one per section: `index.html` (Home — hero + trust bar), `services.html`, `albums.html`, `gallery.html`, `estimator.html`, `why-us.html`, `reviews.html`, `booking.html` — plus the existing `login.html` (9 pages total). Every page shares one navbar, footer, stylesheet and script; the active nav link is set per page (the Book Now button is the active indicator on the booking page)
2. `script.js` rewritten with per-page guards: each feature runs only where its elements exist (lightbox on gallery, estimator on estimator, booking form on booking). The old scroll-spy active-link logic was removed — the active link is now hardcoded per page
3. "Select Plan" / "Get Quote" buttons are now real links to `booking.html?plan=…`, which pre-fills the event field (works even without JavaScript). The estimator's quote now shows a "Book This Package" link to `booking.html` instead of navigating away
4. `vercel.json` needed no change — it serves every file, so each page is served directly at its own URL
5. Tests rewritten for the multi-page site: 37/37 interaction tests + 20/20 auth tests pass; static audit 126/126 braces, 53/53 classes, 34/34 ids; all 9 pages parse cleanly. Test report grew to 63 cases (37 + 6 static checks + 20 auth). Committed and pushed to GitHub; Netlify redeploys automatically

---

### STEP 13 — Login Page Fixed + Full Name on Sign-Up + Real Supabase Project

**Prompt (User):**
> *"configure the supabase correctly, the login page is not correct only make it something good, ask name also when creating the account"*

**AI Actions Taken:**
1. **Blank submit buttons (found on the live site):** the Sign In and Confirm Booking buttons rendered as empty gold bars — `.big` (album-price style: gold text, Playfair) was overriding `.btn`'s dark text, so the label was gold-on-gold and invisible. Fixed by adding `color:#1a1206;font-family:Inter,sans-serif` to `.btn.big` in `style.css` — both submit buttons now show their labels
2. **Full name on sign-up:** `login.html` gained a "Full Name *" field shown only on the Create Account tab (hidden + disabled in Sign In mode, required in sign-up mode). `auth.js` passes it as `user_metadata.full_name` in `signUp()`; the welcome line and the nav link show the name (first name in the nav) instead of the email
3. **Dead link fixed:** the signed-in view's "Book Another Date" pointed at `index.html#booking`, which no longer exists after the 8-page split — now points at `booking.html`
4. **Real Supabase project — configured 4 Dec 2026:** live project "vriddhifilms-studio" (Mumbai, ap-south-1, ref mjowokclnueymdgfucae, free plan), created in the dashboard; `supabase-config.js` now holds the real Project URL + anon key. The `bookings` table + RLS were created from `supabase-schema.sql`, and email confirmation was switched OFF so sign-up works immediately. **Catch found while wiring it in:** tables created by raw SQL get no role grants, so even signed-in users got "permission denied for table bookings" on insert/select — fixed with `grant select, insert on table public.bookings to authenticated;` (RLS still blocks anonymous access). Live API check confirmed sign-up works and stores the full name. **Verified live 4 Dec 2026 ~11:25 IST:** the GRANT ran cleanly (a booking attempt before it failed with "permission denied", confirming the fix); login page shows no setup warning; sign-up returns to the sign-in form; booking saves and lists under My Bookings (test ref VF-630035, deleted afterwards along with both test users). One pre-existing booking remains in the live table — VF-505450 under "Saisujay P" (not touched; likely Sai's own earlier test).
5. Verified: 39/39 interaction + 23/23 auth tests pass (new cases: name hidden/shown per tab, name stored in user_metadata, submit-button text colour, booking link); static audit 126/126 braces, 53/53 classes, 36/36 ids. Test report grew to 68 cases. Committed and pushed to GitHub; Netlify redeploys automatically

---

### STEP 14 — Sign-Up Returns to the Login Page (No Auto-Login)

**Prompt (User):**
> *"after creating account it should come back to login page not directly login to account and in login only email and password is enough"*

**AI Actions Taken:**
1. Changed the sign-up flow in `auth.js`: creating an account no longer logs the user straight in. After a successful sign-up the auto-created session is signed out, the form switches back to the Sign In tab, and a message says "Account created! Please sign in with your email and password." The email stays filled in; the password is cleared. The tab-switch logic was refactored into a shared `setMode()` function so the form can switch tabs programmatically
2. Sign-in is unchanged and asks only for email + password — the Full Name field stays hidden and disabled on the Sign In tab (it appears only on Create Account). After signing in, the user lands on the signed-in view (or back on the booking page if they came from there with a pending booking)
3. The automated tests were rebuilt from scratch in a durable folder (`tests/`, next to the project — the old `/tmp` copies were wiped when the VM was replaced) with jsdom 24 installed there. New auth cases TC-69/70/71 cover the new flow: sign-up returns to the sign-in form without logging in, the "please sign in" message shows, and signing in afterwards works with email + password only. Verified: 40/40 interaction + 26/26 auth tests pass; static audit 126/126 braces, 53/53 classes, 36/36 ids. Test report grew to 71 cases. Committed and pushed to GitHub; Netlify redeploys automatically

---

### STEP 15 — Booking Details to the Owner's WhatsApp

**Prompt (User):**
> *"pre wedding shoot information should go to owners whatsapp number"*

**AI Actions Taken:**
1. Added a "Send booking details on WhatsApp" button to the booking confirmation (`booking.html` + `script.js` `showConfirmation()`). It opens `wa.me/919743274513` with the booking details pre-filled as the message (ref, name, phone, event, date, slot, place, guests, notes) — the customer taps it and sends it from their own WhatsApp, so the details reach Harisha's WhatsApp number **+91 97432 74513**. It works for every booking, including pre-wedding shoots. This is the no-extra-setup way to do it on a static site: fully automatic sending with no tap would need the WhatsApp Business API and the studio's Business account (still listed as a future enhancement in PROJECT_OVERVIEW.md §13)
2. Verified: 42/42 interaction + 26/26 auth tests pass (new cases TC-72/73: the button links to the owner's number, and the pre-filled message carries the booking details); static audit 126/126 braces, 53/53 classes, 36/36 ids. Test report grew to 73 cases. Committed and pushed to GitHub; Netlify redeploys automatically

---

### STEP 16 — Bookings Table on the Website (Owner Page)

**Prompt (User):**
> *"make the booking table to come even in website"*

**AI Actions Taken:**
1. Added an owner-only Bookings page (`bookings.html`) showing the full bookings table on the website itself — every booking (ref, name, phone, email, event, date, slot, place, guests, notes, booked-on), newest first, with a total count — instead of only in the Supabase dashboard. The "Bookings" navbar link appears only when the owner account is signed in; everyone else sees a "studio owner only" gate message, so customer details are never exposed publicly
2. The real lock is in the database: a new Row Level Security policy, "Owner can view all bookings" (`using (auth.jwt() ->> 'email' = 'psaisujay0420@gmail.com')`), lets only the owner account read every row — customers still only see their own. The owner email(s) live in `ADMIN_EMAILS` in `supabase-config.js` (page gate) and in the policy in `supabase-schema.sql` (enforcement); both must match. The policy was applied to the live project via the dashboard SQL Editor
3. Verified: 43/43 interaction + 29/29 auth tests pass (new TC-74–77: page structure, non-owners gated, owner sees all bookings, nav link owner-only); static audit 129/129 braces, 55/55 classes, 42/42 ids. Report grew to 77 cases. Committed and pushed; Netlify redeploys automatically

---

### STEP 17 — Full Name Field Locked on Sign-In (Bug Fix)

**Prompt (User):**
> *"i am not able enter my full name"*

**AI Actions Taken:**
1. Root cause: the Full Name field is a `<label>` inside `.auth-box`, and `.auth-box label{display:block}` beat the browser's `[hidden]` rule — so on the Sign In tab the field showed but was disabled (same bug class as the Step 12 lightbox). Fixed with a global `[hidden]{display:none!important}` rule at the end of `style.css`, so hidden always hides everywhere. The field now appears only on Create Account, enabled; sign-in stays email + password only
2. Verified: 44/44 interaction + 29/29 auth tests pass (new TC-78 checks the field's computed style is truly `display:none` on sign-in — the attribute alone had hidden this bug before); audit 130/130 braces. Report grew to 78 cases. Committed and pushed; Netlify redeploys automatically

---

## TOOLS & TECHNOLOGIES USED

| Tool | Purpose |
|------|---------|
| Muse (Meta) | Full website generation + docs |
| HTML5 | Website structure |
| CSS3 (Custom Properties + Grid/Flex) | Responsive styling |
| Vanilla JavaScript (ES6+) | Interactivity and logic |
| Google Fonts CDN | Playfair Display + Inter fonts |
| Unsplash CDN | All wedding & photography images |
| Supabase JS client (CDN v2) | Auth + database calls from the browser |
| Supabase Auth | Email + password sign up / sign in / sessions |
| Supabase Postgres | `bookings` table + Row Level Security |
| jsdom 24 + Node.js v24 | Automated DOM interaction tests |
| Python | HTML parsing, CSS audit, image verification |
| Git | Version control |
| GitHub (SAISUJAY-PROG) | Remote repository |
| Vercel | Static site deployment |
| Netlify | Live production site (vriddhifilms.netlify.app) |

---

## TIMELINE

| Date | Milestone |
|------|-----------|
| 1 Dec 2026, 19:48 | Assignment request + friend's replica files received |
| 1 Dec 2026, 19:50 | Replica studied; real VriddhiFilms data pulled; Unsplash images verified |
| 1 Dec 2026, 19:52 | Website + docs built; 32/32 DOM tests passed; single zip delivered |
| 1 Dec 2026, 19:56 | Audit fixes applied (test-count, pricing note, gallery wording); separate zips asked |
| 1 Dec 2026, 20:05 | 4 separate zips verified (each under 25 KB) and delivered |
| 1 Dec 2026, 20:10 | Extra zip with 20 test cases delivered (5-zip submission) |
| 1 Dec 2026, 20:15 | GitHub + LinkedIn added to both test files; zips updated |
| 4 Dec 2026 | Supabase backend + login page built/tested (20/20 auth, 32/32 interaction); 6th zip |
| 4 Dec 2026 | GitHub repo + Netlify site live (public); lightbox-on-load bug fixed and redeployed |
| 4 Dec 2026 | Section title bars restyled (gold kickers, italic gold key word, divider) |
| 4 Dec 2026 | Split into 8 pages + login; 37/37 interaction + 20/20 auth tests, 63-case report |
| 4 Dec 2026 | Login fixed (blank buttons), Full Name on sign-up, real Supabase configured; 68-case report |
| 4 Dec 2026 | Sign-up returns to login page (email + password only); 71-case report |
| 4 Dec 2026 | "Send booking details on WhatsApp" button to Harisha's +91 97432 74513; 73-case report |
| 4 Dec 2026 | Owner-only Bookings page — full table on the website when owner signed in; 77-case report |
| 4 Dec 2026 | Full Name field no longer shows locked on sign-in (`[hidden]` CSS fix); 78-case report |

---

*Prompt Record — VriddhiFilms Studio v1.0 — Muse Session, 1 December 2026*
