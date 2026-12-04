# TEST CASES — 20 TEST CASES
## VriddhiFilms Studio – Wedding & Event Photography Website

---

**Project:** VriddhiFilms Studio
**Demo URL (this assignment):** https://vriddhifilms-studio.vercel.app/ (admin: https://vriddhifilms-studio.vercel.app/admin.html)
**Client live site:** https://vriddhifilms.netlify.app/
**Test Date:** 4 December 2026
**Tester:** Sai Sujay P (developer) + automated DOM test suite
**Test Type:** Functional, UI, Responsive (CSS inspection), Integration, Static
**Total Test Cases:** 20
**Passed:** 20 | **Failed:** 0

---

## PROJECT LINKS

- Developer — Sai Sujay P: LinkedIn https://www.linkedin.com/in/saisujay-p/ · GitHub https://github.com/SAISUJAY-PROG
- Demo website (this assignment): https://vriddhifilms-studio.vercel.app/
- Client live website: https://vriddhifilms.netlify.app/

---

## TEST ENVIRONMENT

| Parameter | Value |
|-----------|-------|
| DOM test runner | jsdom 24 on Node.js v24 (49 automated assertions) |
| Static checks | Python HTML parser, CSS brace/class audit, JS `node --check` |
| Link checks | HTTP HEAD on all 13 Unsplash image URLs (all 200) |
| Browsers (code target) | Chrome 130+, Firefox 132+, Safari 17+, Edge 130+ |
| Screen sizes (CSS rules) | 320px, 480px, 768px, 1024px, 1440px, 1920px |
| Hosting | Vercel (CDN, global edge) |

**Note on method:** the site is now 9 separate pages (Home, Services, Albums, Gallery, Estimator, Why Us, Reviews, Booking, Bookings) plus the login page. The VM's headless Chrome is blocked by a runtime browser policy, so no live visual browser run was possible here. Layout and responsiveness were verified by CSS inspection (media queries, grid rules) plus DOM tests. jsdom cannot navigate between pages, so cross-page links are verified by their `href` values and the booking pre-fill is verified by loading `booking.html?plan=…` directly. All behaviour below was executed, not assumed.

---

## MODULE 1: NAVIGATION

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-01 | Navbar renders with 10 links on every page | Navbar visible on all 10 site pages (admin is dashboard-only); Home, Services, Albums, Gallery, Estimator, Why Us, Reviews, Bookings (owner-only, hidden until the owner signs in), Contact, Login; every href points to a real page or `#contact` | 10 links on every page; all hrefs resolve | ✅ PASS |
| TC-02 | Hamburger opens and closes menu | Click adds `.open` to nav links; second click removes it | Menu opens on click, closes on second click | ✅ PASS |

---

## MODULE 2: HERO SECTION

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-03 | Hero renders with photo and stats | `#home` present; hero image loads; stats 100+, 15+, 50+ visible | Section present; hero URL returns HTTP 200; all three stats render | ✅ PASS |
| TC-04 | Hero CTAs link correctly | "Book Your Date" → booking.html, "View Packages" → services.html | Both hrefs correct | ✅ PASS |

---

## MODULE 3: SERVICES

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-05 | 4 service cards with correct prices | Wedding ₹65,000 · Pre-Wedding ₹25,000 · Seemantha ₹15,000 · Gruhapravesha ₹15,000 | 4 cards found; all prices correct | ✅ PASS |
| TC-06 | "Select Plan" pre-fills booking form | Gold Album card links to booking.html?plan=Gold Album; opening that URL sets the event field | Link href correct; event field = "Gold Album" | ✅ PASS |

---

## MODULE 4: SIGNATURE ALBUMS

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-07 | 3 album tiers with correct prices | Silver ₹35,000 · Gold ₹65,000 · Platinum Royal ₹1,10,000 | 3 cards found; all prices correct | ✅ PASS |
| TC-08 | Gold "MOST POPULAR" ribbon | Ribbon visible on the Gold card | `<div class="rib">★ MOST POPULAR</div>` present on Gold | ✅ PASS |

---

## MODULE 5: PRICE ESTIMATOR

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-09 | Placeholder before selection | "Select an event and a package" shown | Placeholder shown | ✅ PASS |
| TC-10 | Gold Wedding + Drone | (65,000×1.0+8,000)×1.18 = ₹86,140 | ₹86,140 displayed | ✅ PASS |
| TC-11 | Silver Seemantha, no add-ons | (35,000×0.5)×1.18 = ₹20,650 | ₹20,650 displayed | ✅ PASS |
| TC-12 | Platinum Wedding, no add-ons | (110,000×1.0)×1.18 = ₹1,29,800 | ₹1,29,800 displayed | ✅ PASS |

---

## MODULE 6: BOOKING FORM

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-13 | Empty submit blocked | Error shown, no confirmation | Error visible, form stays | ✅ PASS |
| TC-14 | Invalid email blocked | "notanemail" rejected | Confirmation stays hidden | ✅ PASS |
| TC-15 | Valid submit confirms with reference | Success card with name, event, date, slot; reference `VF-` + 6 digits | All details shown; `VF-######` matched | ✅ PASS |
| TC-16 | "Book Another Date" resets form | Form re-appears empty | Form reset and shown | ✅ PASS |

---

## MODULE 7: GALLERY & RESPONSIVE

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-17 | Lightbox opens and closes | Click image → lightbox with same src; Esc closes it | Opens with clicked src; hidden after Esc | ✅ PASS |
| TC-18 | Responsive breakpoints exist | Media queries at 1024px and 768px; `.links` hidden, hamburger shown ≤768px | 2 `@media` rules in CSS; mobile menu rules present | ✅ PASS |

---

## MODULE 8: PERFORMANCE & LINKS

| TC-ID | Test Case | Expected Result | Actual Result | Status |
|-------|-----------|-----------------|---------------|--------|
| TC-19 | Static checks pass | Every file under 25 KB; HTML parses clean; JS valid; CSS braces balanced and every class defined; submit buttons have visible labels | Largest file 24,992 bytes; 0 HTML errors across 11 pages; `node --check` passes; 136/136 braces; 59/59 classes; 57/57 ids; `.btn.big` sets dark text | ✅ PASS |
| TC-20 | Project links present, no JS errors | Sai LinkedIn + GitHub and client LinkedIn in footer on every page; script runs without throwing | All 3 links found on every page; 0 errors in DOM runs | ✅ PASS |

---

## SUMMARY

| Module | Total TCs | Passed | Failed |
|--------|-----------|--------|--------|
| Navigation | 2 | 2 | 0 |
| Hero Section | 2 | 2 | 0 |
| Services | 2 | 2 | 0 |
| Signature Albums | 2 | 2 | 0 |
| Price Estimator | 4 | 4 | 0 |
| Booking Form | 4 | 4 | 0 |
| Gallery & Responsive | 2 | 2 | 0 |
| Performance & Links | 2 | 2 | 0 |
| **TOTAL** | **20** | **20** | **0** |

### Overall Result: ✅ ALL 20 TESTS PASSED

---

*Test Cases — VriddhiFilms Studio v1.0 — 4 December 2026*
