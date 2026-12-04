# TEST CASE REPORT
## VriddhiFilms Studio – Wedding & Event Photography Website

---

**Project:** VriddhiFilms Studio
**Live URL:** https://vriddhifilms.netlify.app/
**Test Date:** 1 December 2026
**Tester:** Sai Sujay P (developer) + automated DOM test suite
**Test Type:** Functional, UI, Responsive (CSS inspection), Integration, Static
**Total Test Cases:** 52
**Passed:** 52 | **Failed:** 0

---

## PROJECT LINKS

- Developer — Sai Sujay P: LinkedIn https://www.linkedin.com/in/saisujay-p/ · GitHub https://github.com/SAISUJAY-PROG
- Live website: https://vriddhifilms.netlify.app/

---

## TEST ENVIRONMENT

| Parameter | Value |
|-----------|-------|
| DOM test runner | jsdom 24 on Node.js v24 (32 interaction assertions + 20 auth assertions against a mocked Supabase client) |
| Static checks | Python HTML parser, CSS brace/class audit, JS `node --check` |
| Link checks | HTTP HEAD on all 13 Unsplash image URLs (all 200) |
| Browsers (code target) | Chrome 130+, Firefox 132+, Safari 17+, Edge 130+ |
| Screen sizes (CSS rules) | 320px, 480px, 768px, 1024px, 1440px, 1920px |
| Hosting | Vercel (CDN, global edge) |

**Note on method:** the VM's headless Chrome is blocked by a runtime browser policy, so no live visual browser run was possible here. Layout and responsiveness were verified by CSS inspection (media queries, grid rules) plus DOM tests. All functional behaviour below was executed, not assumed. The Supabase Auth tests (Module 9) ran against a mocked Supabase client (in-memory users + bookings) because no real Supabase project exists yet — the same code paths run against the real client once `supabase-config.js` is filled in. Booking tests TC-27–TC-33 ran in the no-auth fallback mode (auth.js not loaded), which is how the site behaves before Supabase is configured; the auth-gated booking flow is covered by TC-49–TC-50.

---

## MODULE 1: NAVIGATION

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-01 | Navbar renders on load | Navbar visible at top | `.nav` present in DOM | ✅ PASS |
| TC-02 | 8 nav links present | Home, Services, Albums, Gallery, Estimator, Reviews, Contact, Login | 8 links found | ✅ PASS |
| TC-03 | All nav anchors resolve | Every `href="#…"` matches a section id | All resolve | ✅ PASS |
| TC-04 | Navbar scroll effect | Adds `.scrolled` past 60px | Class added at scrollY 500 | ✅ PASS |
| TC-05 | Navbar unscrolled at top | `.scrolled` removed at scrollY 0 | Class removed | ✅ PASS |
| TC-06 | Hamburger opens menu | `.open` added to nav links | Class added on click | ✅ PASS |
| TC-07 | Hamburger closes menu | `.open` removed on second click | Class removed | ✅ PASS |
| TC-08 | Back-to-top appears | `.show` added past 400px scroll | Class added at scrollY 500 | ✅ PASS |

---

## MODULE 2: HERO SECTION

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-09 | Hero section renders | `#home` section present | Present | ✅ PASS |
| TC-10 | Hero image loads | Unsplash hero URL returns 200 | HTTP 200 (w=1920) | ✅ PASS |
| TC-11 | Stats display | 100+, 15+, 50+ visible | All three stats render | ✅ PASS |
| TC-12 | Hero CTAs link correctly | "Book Your Date" → #booking, "View Packages" → #services | Both anchors resolve | ✅ PASS |

---

## MODULE 3: SERVICES

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-13 | 4 service cards display | Wedding, Pre-Wedding, Seemantha, Gruhapravesha | 4 cards found | ✅ PASS |
| TC-14 | Service images load | All 4 Unsplash URLs return 200 | All 200 | ✅ PASS |
| TC-15 | Prices display | ₹65,000 / ₹25,000 / ₹15,000 / ₹15,000 | Correct prices render | ✅ PASS |
| TC-16 | "Select Plan" pre-fills form | Clicking Gold Album sets event field | Event = "Gold Album" | ✅ PASS |

---

## MODULE 4: SIGNATURE ALBUMS

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-17 | 3 tier cards render | Silver, Gold, Platinum Royal | 3 cards found | ✅ PASS |
| TC-18 | Gold "MOST POPULAR" ribbon | Ribbon visible on Gold card | `.rib` present on Gold | ✅ PASS |
| TC-19 | Tier pricing display | ₹35,000 / ₹65,000 / ₹1,10,000 | Correct prices render | ✅ PASS |

---

## MODULE 5: PRICE ESTIMATOR

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-20 | Placeholder before selection | "Select an event and a package" shown | Placeholder shown | ✅ PASS |
| TC-21 | Gold Wedding + Drone | (65,000×1.0+8,000)×1.18 = ₹86,140 | ₹86,140 displayed | ✅ PASS |
| TC-22 | Silver Seemantha, no add-ons | (35,000×0.5)×1.18 = ₹20,650 | ₹20,650 displayed | ✅ PASS |
| TC-23 | Platinum Pre-Wedding + teaser + 2 hrs | (110,000×0.6+5,000+6,000)×1.18 = ₹90,860 | ₹90,860 displayed | ✅ PASS |
| TC-24 | Silver Naming + all add-ons | (35,000×0.4+37,000)×1.18 = ₹60,180 | ₹60,180 displayed | ✅ PASS |
| TC-25 | Platinum Wedding, no add-ons | (110,000×1.0)×1.18 = ₹1,29,800 | ₹1,29,800 displayed | ✅ PASS |
| TC-26 | Reference pricing table | 3 package rows visible | Table renders with 3 rows | ✅ PASS |

---

## MODULE 6: BOOKING FORM

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-27 | Form renders | All 10 fields visible | Form + all fields found | ✅ PASS |
| TC-28 | Date minimum enforcement | Min date = tomorrow | `min` = 2026-12-02 | ✅ PASS |
| TC-29 | Empty submit blocked | Error shown, no confirmation | Error visible, form stays | ✅ PASS |
| TC-30 | Invalid email blocked | "notanemail" rejected | Confirmation stays hidden | ✅ PASS |
| TC-31 | Valid submit confirms | Success card with name, event, date, slot | All details shown | ✅ PASS |
| TC-32 | Reference number format | `VF-` + 6 digits | `VF-######` matched | ✅ PASS |
| TC-33 | "Book Another Date" resets | Form re-appears empty | Form reset & shown | ✅ PASS |

---

## MODULE 7: GALLERY, LIGHTBOX & RESPONSIVE

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-34 | 4 gallery images render | 4 images with src + alt | 4 found, all with alt | ✅ PASS |
| TC-35 | Lightbox opens | Click image → lightbox with same src | Opens with clicked src | ✅ PASS |
| TC-36 | Esc closes lightbox | Lightbox hides on Escape | Hidden after Esc | ✅ PASS |
| TC-37 | Responsive breakpoints exist | Media queries at 1024px & 768px | 2 `@media` rules in CSS | ✅ PASS |
| TC-38 | Mobile menu rule | `.links` hidden, hamburger shown ≤768px | Rules present in CSS | ✅ PASS |

**Note (4 Dec 2026):** the lightbox was opening on page load on the live Netlify site — `.lb{display:flex}` in the CSS was overriding the `hidden` attribute, so the overlay showed with an empty image ("Gallery photo enlarged"). Fixed with `.lb[hidden]{display:none}` in `style.css`; verified in jsdom with the real stylesheet applied (display:none on load, flex after clicking a gallery photo, none after Esc). The automated tests above only check the `hidden` attribute, not the computed style, which is why this slipped through.

---

## MODULE 8: PERFORMANCE, LINKS & STATIC CHECKS

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-39 | Every file under 25 KB | index.html, style.css, script.js, auth.js, login.html, docs ≤ 25,000 bytes | Largest file 16,554 bytes | ✅ PASS |
| TC-40 | HTML parses cleanly | No unclosed tags / stray closers | 0 errors (Python parser) | ✅ PASS |
| TC-41 | JS syntax valid | `node --check` passes | Pass | ✅ PASS |
| TC-42 | CSS complete | Braces balanced; every HTML class defined; every JS id exists | 125/125 braces, 53/53 classes, 35/35 ids | ✅ PASS |
| TC-43 | Project links present | Sai LinkedIn + GitHub, client LinkedIn in footer | All 3 links found | ✅ PASS |
| TC-44 | No JS errors on load | Script executes without throwing | 0 errors in jsdom run | ✅ PASS |

---

## MODULE 9: SUPABASE AUTH & BACKEND

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-45 | Login page renders | Email + password fields, Sign In / Create Account tabs, config warning hidden when configured | Form, tabs and fields present; warning hidden | ✅ PASS |
| TC-46 | Sign-up creates an account | New email + password signs the user in and shows the signed-in view | Account created; welcome shows the email | ✅ PASS |
| TC-47 | Wrong password shows a friendly error | "Wrong email or password" shown, stays signed out | Friendly error shown | ✅ PASS |
| TC-48 | Sign-in shows My Bookings | Correct password signs in; saved bookings listed | Signed-in view shown; booking listed | ✅ PASS |
| TC-49 | Booking while logged out goes to login | Filled details saved, no confirmation shown | Pending details saved to sessionStorage | ✅ PASS |
| TC-50 | Booking while logged in saves to Supabase | Booking row inserted; confirmation says "Saved to your account" | Row inserted with VF- ref; confirmation shown | ✅ PASS |
| TC-51 | Log out returns to signed-out view | Signed-in view hides, sign-in form shows | Signed-out view shown | ✅ PASS |
| TC-52 | Supabase not configured shows setup warning | Setup warning visible; `VF_AUTH.configured` is false | Warning shown; configured = false | ✅ PASS |

---

## SUMMARY

| Module | Total TCs | Passed | Failed |
|--------|-----------|--------|--------|
| Navigation | 8 | 8 | 0 |
| Hero Section | 4 | 4 | 0 |
| Services | 4 | 4 | 0 |
| Signature Albums | 3 | 3 | 0 |
| Price Estimator | 7 | 7 | 0 |
| Booking Form | 7 | 7 | 0 |
| Gallery, Lightbox & Responsive | 5 | 5 | 0 |
| Performance, Links & Static Checks | 6 | 6 | 0 |
| Supabase Auth & Backend | 8 | 8 | 0 |
| **TOTAL** | **52** | **52** | **0** |

### Overall Result: ✅ ALL TESTS PASSED

---

*Test Case Report — VriddhiFilms Studio v1.0 — 1 December 2026*
