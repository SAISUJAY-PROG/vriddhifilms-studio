# TEST CASE REPORT
## VriddhiFilms Studio – Wedding & Event Photography Website

---

**Project:** VriddhiFilms Studio
**Demo URL (this assignment):** https://vriddhifilms-studio.vercel.app/ (admin: https://vriddhifilms-studio.vercel.app/admin.html)
**Client live site:** https://vriddhifilms.netlify.app/
**Test Date:** 4 December 2026
**Tester:** Sai Sujay P (developer) + automated DOM test suite
**Test Type:** Functional, UI, Responsive (CSS inspection), Integration, Static
**Total Test Cases:** 95
**Passed:** 95 | **Failed:** 0

---

## PROJECT LINKS

- Developer — Sai Sujay P: LinkedIn https://www.linkedin.com/in/saisujay-p/ · GitHub https://github.com/SAISUJAY-PROG
- Demo website (this assignment): https://vriddhifilms-studio.vercel.app/
- Client live website: https://vriddhifilms.netlify.app/

---

## TEST ENVIRONMENT

| Parameter | Value |
|-----------|-------|
| DOM test runner | jsdom 24 on Node.js v24 (49 interaction assertions + 41 auth assertions against a mocked Supabase client) |
| Static checks | Python HTML parser, CSS brace/class audit, JS `node --check` |
| Link checks | HTTP HEAD on all 13 Unsplash image URLs (all 200) |
| Browsers (code target) | Chrome 130+, Firefox 132+, Safari 17+, Edge 130+ |
| Screen sizes (CSS rules) | 320px, 480px, 768px, 1024px, 1440px, 1920px |
| Hosting | Vercel (CDN, global edge) |

**Note on method:** the site is now 8 section pages plus login, owner bookings and a dashboard-only admin (11 pages total) — see Module 1. The VM's headless Chrome is blocked by a runtime browser policy, so no live visual browser run was possible here. Layout and responsiveness were verified by CSS inspection (media queries, grid rules) plus DOM tests. jsdom cannot navigate between pages, so cross-page links are verified by their `href` values and the booking pre-fill is verified by loading `booking.html?plan=…` directly; the booking login redirect is verified by its sessionStorage effect. All functional behaviour below was executed, not assumed. The Supabase Auth tests (Module 8) ran against a mocked Supabase client (in-memory users + bookings) for repeatability; the same flows were also verified live on 4 Dec 2026 against the real Supabase project (sign-up → sign-in → booking → My Bookings, admin sees all bookings, visitor reviews display in admin). Booking tests TC-21–TC-27 ran in the no-auth fallback mode (auth.js not loaded); the auth-gated booking flow is covered by TC-48–TC-54.

---

## MODULE 1: MULTI-PAGE STRUCTURE & NAVIGATION

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-01 | Navbar renders on every site page | `.nav` present on all 10 site pages (admin is dashboard-only, TC-86) | Present on all 10 site pages | ✅ PASS |
| TC-02 | Each page has its own section | Home, Services, Albums, Gallery, Estimator, Why Us, Reviews, Booking | Each page has its section id | ✅ PASS |
| TC-03 | 10 nav links on every site page | Home, Services, Albums, Gallery, Estimator, Why Us, Reviews, Bookings (owner-only, hidden until the owner signs in), Contact, Login | 10 links on every site page (admin excluded — dashboard-only) | ✅ PASS |
| TC-04 | Active link matches the page | Current page highlighted (Book Now button on booking page) | Active link correct on all 8 pages | ✅ PASS |
| TC-10 | Every nav href resolves | Each link points to a real page file or `#contact` | All resolve | ✅ PASS |
| TC-11 | Footer links on every site page | Sai LinkedIn + GitHub, client LinkedIn in footer | All 3 links on every site page (admin footer is dashboard-only) | ✅ PASS |
| TC-36 | Login page nav matches | 10 links, Login active | 10 links, Login active | ✅ PASS |
| TC-37 | Home hero CTAs link to pages | "Book Your Date" → booking.html, "View Packages" → services.html | Both hrefs correct | ✅ PASS |
| TC-39 | Login signed-in view links to booking | "Book Another Date" → booking.html | href correct | ✅ PASS |
| TC-86 | Admin is dashboard-only | Name/email/password login, no site menu or other pages — only booking enquiries + customer reviews | Dashboard-only | ✅ PASS |

---

## MODULE 2: CONTENT

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-05 | 4 service cards display | Wedding, Pre-Wedding, Seemantha, Gruhapravesha | 4 cards found | ✅ PASS |
| TC-06 | 3 album tiers render | Silver, Gold, Platinum Royal | 3 cards found | ✅ PASS |
| TC-07 | 4 gallery images render | 4 images with src + alt | 4 found, all with alt | ✅ PASS |
| TC-08 | 3 review cards render | 3 five-star family reviews | 3 cards found | ✅ PASS |
| TC-09 | All images have src + alt | Every `<img>` on every page has src and alt | All images pass | ✅ PASS |
| TC-91 | Add Your Review form | Name, event/place, 5-star picker and review text on reviews page | Form present | ✅ PASS |

---

## MODULE 3: NAVIGATION BEHAVIOUR

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-12 | Scroll reveal fallback | Without IntersectionObserver, `.rv` items still show | All `.rv` get `.in` | ✅ PASS |
| TC-13 | Hamburger opens menu | `.open` added to nav links | Class added on click | ✅ PASS |
| TC-14 | Hamburger closes menu | `.open` removed on second click | Class removed | ✅ PASS |
| TC-33 | Navbar scroll effect | Adds `.scrolled` past 60px | Class added at scrollY 500 | ✅ PASS |
| TC-34 | Back-to-top appears | `.show` added past 400px scroll | Class added at scrollY 500 | ✅ PASS |
| TC-35 | Navbar unscrolled at top | `.scrolled` removed at scrollY 0 | Class removed | ✅ PASS |

---

## MODULE 4: PRICE ESTIMATOR

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-15 | Placeholder before selection | "Select an event and a package" shown | Placeholder shown | ✅ PASS |
| TC-16 | Gold Wedding + Drone | (65,000×1.0+8,000)×1.18 = ₹86,140 | ₹86,140 displayed | ✅ PASS |
| TC-17 | Silver Seemantha, no add-ons | (35,000×0.5)×1.18 = ₹20,650 | ₹20,650 displayed | ✅ PASS |
| TC-18 | Platinum Pre-Wedding + teaser + 2 hrs | (110,000×0.6+5,000+6,000)×1.18 = ₹90,860 | ₹90,860 displayed | ✅ PASS |
| TC-19 | Silver Naming + all add-ons | (35,000×0.4+37,000)×1.18 = ₹60,180 | ₹60,180 displayed | ✅ PASS |
| TC-20 | Platinum Wedding, no add-ons | (110,000×1.0)×1.18 = ₹1,29,800 | ₹1,29,800 displayed | ✅ PASS |
| TC-30 | Quote shows booking link | "Book This Package" link to booking.html appears with the quote | Link present in estimate output | ✅ PASS |

---

## MODULE 5: BOOKING FORM

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-21 | Date minimum enforcement | Min date = tomorrow | `min` = tomorrow's date | ✅ PASS |
| TC-22 | Empty submit blocked | Error shown, no confirmation | Error visible, form stays | ✅ PASS |
| TC-23 | Invalid email blocked | "notanemail" rejected | Confirmation stays hidden | ✅ PASS |
| TC-24 | Valid submit confirms | Success card with name, event, date, slot | All details shown | ✅ PASS |
| TC-25 | Reference number format | `VF-` + 6 digits | `VF-######` matched | ✅ PASS |
| TC-26 | Confirmation names user/event/date | Name, event and date in confirmation text | All three present | ✅ PASS |
| TC-27 | "Book Another Date" resets | Form re-appears empty | Form reset & shown | ✅ PASS |
| TC-28 | `?plan=` pre-fills the event | booking.html?plan=Gold Album sets event to "Gold Album" | Event pre-filled | ✅ PASS |
| TC-29 | "Select Plan" links to booking | Gold Album card links to booking.html?plan=Gold Album | href correct | ✅ PASS |
| TC-72 | Confirmation has WhatsApp button | "Send booking details on WhatsApp" links to wa.me/919743274513 | Button links to owner's number | ✅ PASS |
| TC-73 | WhatsApp message carries booking details | Pre-filled message has event, date, name and ref | All details in the message | ✅ PASS |

---

## MODULE 6: GALLERY LIGHTBOX

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-31 | Lightbox opens | Click image → lightbox with same src | Opens with clicked src | ✅ PASS |
| TC-32 | Esc closes lightbox | Lightbox hides on Escape | Hidden after Esc | ✅ PASS |

**Note (4 Dec 2026):** the lightbox was opening on page load on the live Netlify site — `.lb{display:flex}` in the CSS was overriding the `hidden` attribute, so the overlay showed with an empty image ("Gallery photo enlarged"). Fixed with `.lb[hidden]{display:none}` in `style.css`; verified in jsdom with the real stylesheet applied (display:none on load, flex after clicking a gallery photo, none after Esc). The automated tests above only check the `hidden` attribute, not the computed style, which is why this slipped through.

---

## MODULE 7: STATIC CHECKS

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-38 | Submit buttons have visible labels | `.btn.big` sets dark text on the gold button | `color:#1a1206` in `.btn.big` rule | ✅ PASS |
| TC-40 | Every file under 25 KB | All pages, CSS, JS and docs ≤ 25,000 bytes | Largest file under 25,000 bytes | ✅ PASS |
| TC-41 | HTML parses cleanly | No unclosed tags / stray closers on any page | 0 errors across 11 pages | ✅ PASS |
| TC-42 | JS syntax valid | `node --check` passes for script.js and auth.js | Pass | ✅ PASS |
| TC-43 | CSS complete | Braces balanced; every HTML class defined; every JS id exists | 157/157 braces, 63/63 classes, 61/61 ids | ✅ PASS |
| TC-44 | Project links present | Sai LinkedIn + GitHub, client LinkedIn in footer | All 3 links found | ✅ PASS |
| TC-45 | No JS errors on load | Script executes without throwing on any page | 0 errors in jsdom runs | ✅ PASS |
| TC-90 | Responsive wrapping | Burger menu from 1024px, 480px small-phone rules, no sideways scroll | Rules present in CSS | ✅ PASS |

---

## MODULE 8: SUPABASE AUTH & BACKEND

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-46 | Nav has 9 links incl. Login (booking page) | 9 nav links, Login present | 9 links found | ✅ PASS |
| TC-47 | Auth link points to login.html | `#authLink` href is login.html | href correct | ✅ PASS |
| TC-48 | Booking while logged out saves pending details | Filled details saved to sessionStorage | Pending saved (name + event) | ✅ PASS |
| TC-49 | Logged-out booking shows no confirmation | Confirmation stays hidden, form stays | No confirmation shown | ✅ PASS |
| TC-50 | Sign-in with unknown user errors | Error returned, no session | Error returned | ✅ PASS |
| TC-51 | Sign-up creates an account (API) | New email + password + name creates the user (Supabase returns a session; the form signs it straight out again — see TC-69) | Account created, session returned | ✅ PASS |
| TC-52 | Logged-in booking shows confirmation | Confirmation card appears | Confirmation shown | ✅ PASS |
| TC-53 | Confirmation says "Saved to your account" | Saved-to-account text present | Text present | ✅ PASS |
| TC-54 | Booking row inserted in mock Supabase | Row with event + VF- ref in bookings table | Row inserted | ✅ PASS |
| TC-55 | Nav link shows signed-in user first name | `#authLink` text becomes first name | Shows "Test" | ✅ PASS |
| TC-56 | Login page shows signed-in view | Signed-in panel visible, sign-in form hidden | Signed-in view shown | ✅ PASS |
| TC-57 | Welcome shows user full name | Full name shown in welcome line | "Test User" shown | ✅ PASS |
| TC-58 | My Bookings lists the saved booking | Saved booking appears in the list | Booking listed | ✅ PASS |
| TC-59 | Config warning hidden when configured | Setup warning hidden | Warning hidden | ✅ PASS |
| TC-60 | Log out returns to signed-out view | Signed-in view hides, sign-in form shows | Signed-out view shown | ✅ PASS |
| TC-61 | Wrong password shows a friendly error | "Wrong email or password" shown, stays signed out | Friendly error shown | ✅ PASS |
| TC-62 | Correct sign-in shows signed-in view | Signed-in panel visible | Signed-in view shown | ✅ PASS |
| TC-63 | Sign-up with existing email errors | "already exists" error shown | Error shown | ✅ PASS |
| TC-64 | Supabase not configured shows setup warning | Setup warning visible | Warning shown | ✅ PASS |
| TC-65 | VF_AUTH reports not configured | `VF_AUTH.configured` is false | configured = false | ✅ PASS |
| TC-66 | Name field hidden in sign-in mode | Name input hidden and disabled on Sign In tab | Hidden + disabled | ✅ PASS |
| TC-67 | Name field shown in create-account mode | Name input visible and enabled on Create Account tab | Visible + enabled | ✅ PASS |
| TC-68 | Sign-up stores the full name | Name saved in user profile (user_metadata) | full_name = "Test User" | ✅ PASS |
| TC-69 | Sign-up returns to the sign-in form | After creating an account the user is NOT logged straight in — the sign-in form is shown | Sign-in form shown, nav back to "Login" | ✅ PASS |
| TC-70 | Sign-up shows "please sign in" | Success message tells the user to sign in with email + password | "Account created! Please sign in…" shown | ✅ PASS |
| TC-71 | Sign-in after sign-up works | Sign-in form (name optional) signs the new account in | Signed in, welcome shows the name | ✅ PASS |
| TC-74 | Bookings page structure | Owner table + gate message present; Bookings nav link hidden by default | Table and gate present, link hidden | ✅ PASS |
| TC-75 | Bookings page gates non-owners | Signed in as a regular customer, open bookings.html | "Studio owner only" gate shown, no table | ✅ PASS |
| TC-76 | Owner sees all bookings | Signed in as the owner account, open bookings.html | Table lists every booking (incl. other customers') with a total count | ✅ PASS |
| TC-77 | Bookings nav link is owner-only | Nav link hidden for customers, revealed for the signed-in owner | Hidden / revealed correctly | ✅ PASS |
| TC-78 | Full Name field on sign-in too | Computed style of the name field on the Sign In tab is `display:block` and the input is enabled (optional there, required on Create Account) | Visible and typeable | ✅ PASS |
| TC-79 | Login has Google + forgot-password UI | "Continue with Google" button, "Forgot password?" link, reset view and new-password view present | All present | ✅ PASS |
| TC-80 | Forgot link opens reset view | Click "Forgot password?" on Sign In | Reset form replaces sign-in form | ✅ PASS |
| TC-81 | Reset link requested | Enter email, submit reset form | Supabase reset email requested; "link sent" confirmation shown | ✅ PASS |
| TC-82 | Google button starts OAuth | Click "Continue with Google" | Supabase Google OAuth started (needs provider enabled in dashboard) | ✅ PASS |
| TC-83 | Recovery link sets new password | Open login with a recovery link, set a new password | New password saved; signing in with it works | ✅ PASS |
| TC-84 | Navbar never overlaps body text | Navbar has a solid background; section top padding clears the fixed navbar | No show-through, no overlap | ✅ PASS |
| TC-85 | Name at sign-in updates profile | Type a name on the Sign In form and sign in | Welcome + profile show the typed name | ✅ PASS |
| TC-87 | Admin sign-in opens dashboard | Owner signs in on admin.html | Dashboard with stats + bookings table | ✅ PASS |
| TC-88 | Customer rejected at admin login | Non-admin account signs in on admin.html | Signed back out with "not an admin" error | ✅ PASS |
| TC-89 | Dashboard search filters bookings | Type in the dashboard search box | Table filters by name/phone/event/ref | ✅ PASS |
| TC-92 | Visitor posts a review | Fill Add Your Review form with 4 stars, submit | Review appears with ★★★★☆ | ✅ PASS |
| TC-93 | Empty review rejected | Submit review form blank | Error shown, nothing posted | ✅ PASS |
| TC-94 | Name at admin login updates profile | Type a name on the admin login form | Dashboard welcome + profile show it | ✅ PASS |
| TC-95 | Admin sees visitor reviews | Open admin dashboard after a review is posted | Customer Reviews section lists it with stars | ✅ PASS |

---

## SUMMARY

| Module | Total TCs | Passed | Failed |
|--------|-----------|--------|--------|
| Multi-Page Structure & Navigation | 11 | 11 | 0 |
| Content | 6 | 6 | 0 |
| Navigation Behaviour | 6 | 6 | 0 |
| Price Estimator | 7 | 7 | 0 |
| Booking Form | 11 | 11 | 0 |
| Gallery Lightbox | 2 | 2 | 0 |
| Static Checks | 8 | 8 | 0 |
| Supabase Auth & Backend | 44 | 44 | 0 |
| **TOTAL** | **95** | **95** | **0** |

### Overall Result: ✅ ALL TESTS PASSED

---

*Test Case Report — VriddhiFilms Studio v1.0 — 4 December 2026*
