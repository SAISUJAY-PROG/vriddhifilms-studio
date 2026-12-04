# CLIENT REQUIREMENTS
## VriddhiFilms Studio — Website Requirements Document

---

**Client:** Harisha (Harish V) — Founder & Lead Cinematographer, VriddhiFilms Studio
**Client LinkedIn:** https://www.linkedin.com/in/harish-v-b68223452/
**Client Instagram:** https://www.instagram.com/vriddhifilms/
**Client Phone / WhatsApp:** +91 97432 74513 · +91 86180 97043
**Studio:** Kuvempu Road, Mission Compound, Shivamogga, Karnataka 577201
**Developer:** Sai Sujay P — https://www.linkedin.com/in/saisujay-p/ · https://github.com/SAISUJAY-PROG
**Date:** 1 December 2026
**Version:** 1.0

---

## 1. CLIENT BACKGROUND

VriddhiFilms Studio is a photography & cinema studio in Shivamogga run by Harisha, with 8+ years of experience, 100+ weddings covered across 15+ districts of Karnataka, and 50+ five-star families. The studio covers traditional Karnataka weddings (Haviyaka, Brahmin, Gowda, Vokkaliga, Lingayat), pre-wedding shoots in the Western Ghats and coast, Seemantha (baby shower), Gruhapravesha (house warming), naming ceremonies, and 4K cinematic films with licensed drone coverage. The studio's live site is https://vriddhifilms.netlify.app/.

The client asked for a clean, fast, single-page website that works as a digital storefront and brings booking enquiries on WhatsApp.

---

## 2. FUNCTIONAL REQUIREMENTS

| ID | Requirement | Priority | Status |
|----|-------------|----------|--------|
| FR-01 | Fixed navbar with logo, section links, Book Now button | Must | ✅ Done |
| FR-02 | Hero section with studio tagline, CTAs and stats (100+ weddings, 15+ districts, 50+ families) | Must | ✅ Done |
| FR-03 | Services section — 4 services with photo, description, features, starting price | Must | ✅ Done |
| FR-04 | Signature album tiers — Silver ₹35,000 / Gold ₹65,000 / Platinum ₹1,10,000 | Must | ✅ Done |
| FR-05 | Gallery (4+ sample photos) with click-to-enlarge lightbox | Must | ✅ Done |
| FR-06 | Interactive price estimator — event × package + add-ons + 18% GST, live total | Must | ✅ Done |
| FR-07 | Why Choose Us section — 4 reasons with photos | Should | ✅ Done |
| FR-08 | Testimonials — 3 real family reviews with name, city, event, date | Must | ✅ Done |
| FR-09 | Booking form — name, phone, email, event, date, slot, district, guests, notes, terms | Must | ✅ Done |
| FR-10 | Booking confirmation screen with reference number (VF-XXXXXX) | Must | ✅ Done |
| FR-11 | "Select Plan" buttons pre-fill the booking form's event field | Should | ✅ Done |
| FR-12 | Footer with studio address, phones, hours, Instagram, project links | Must | ✅ Done |
| FR-13 | Mobile hamburger menu at ≤1024px (tablet + phone) | Must | ✅ Done |
| FR-14 | Back-to-top button after scrolling | Could | ✅ Done |
| FR-15 | Admin login (name + email + password) with owner dashboard — booking stats, search, full table | Must | ✅ Done |
| FR-16 | Add Your Review form — name, event/place, star rating, review text | Should | ✅ Done |

---

## 3. NON-FUNCTIONAL REQUIREMENTS

| ID | Requirement | Target | Status |
|----|-------------|--------|--------|
| NFR-01 | Fully responsive (320px → 1920px) | No horizontal scroll at any width | ✅ Done |
| NFR-02 | Zero dependencies, no build step | Open `index.html` and it works | ✅ Done |
| NFR-03 | Every submitted file under 25 KB | All files ≤ 25,000 bytes | ✅ Done |
| NFR-04 | Fast load — images via CDN, no local assets | First paint < 2 s on broadband | ✅ Done |
| NFR-05 | Real photos only — never AI-looking images | All photos verified Unsplash wedding photos | ✅ Done |
| NFR-06 | Works without backend | Form confirms client-side | ✅ Done |
| NFR-07 | Accessible forms — labels, required markers, validation | HTML5 validation on all fields | ✅ Done |
| NFR-08 | Deployable to Vercel in one click | `vercel.json` serves all files | ✅ Done |

---

## 4. CLIENT'S EXPLICIT ASKS (from working sessions)

1. **Clean photos, no Instagram UI** — no comment panels or sidebars baked into images.
2. **Real photos, never AI-looking** — if a photo is not available, use a real searched photo.
3. **Correct covers** — Seemantha cover must show a baby-shower scene, Gruhapravesha cover a house-warming scene (never a wedding photo in the wrong place).
4. **Kannada culture first** — Haviyaka, Brahmin, Gowda, Vokkaliga & Lingayat rituals named correctly.
5. **WhatsApp-first contact** — phone and WhatsApp prominent; enquiries should reach Harisha directly.
6. **Honest pricing** — estimator shows the maths (base, add-ons, GST) instead of a single hidden number.
7. **End-to-end delivery** — the developer builds and delivers the finished site; the client only reviews.

---

## 5. CONTENT SOURCES

- Services, albums, reviews, prices: studio's own records (studioData.js, Nov 2026). Album tiers (₹35,000 / ₹65,000 / ₹1,10,000) are the studio's real prices; service starting prices, estimator multipliers, add-on prices and GST are indicative assignment figures — final quotes are confirmed on WhatsApp.
- Photos: Unsplash CDN (free licence), each URL verified live and visually checked 1 Dec 2026 (see PROJECT_OVERVIEW.md §6). They are sample/stand-in photos for this lightweight submission, not the studio's own work — the studio's real photos are on the live site https://vriddhifilms.netlify.app/ and Instagram @vriddhifilms.
- Contact details: studio's Instagram bio and Google Business listing.

---

## 6. ACCEPTANCE CRITERIA

- [ ] Site opens from `index.html` with no console errors
- [ ] All 8 sections render; navbar links scroll to the right section
- [ ] Estimator maths verified: Gold wedding + drone = (₹65,000 × 1.0 + ₹8,000) × 1.18 = ₹86,140
- [ ] Booking form blocks empty/invalid submits; valid submit shows VF- reference
- [ ] Mobile (360px) shows hamburger menu and single-column layout
- [ ] Every file in the submission zip is under 25 KB

---

## 7. SIGN-OFF

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Client | Harisha (Harish V) | 1 Dec 2026 | _Pending review_ |
| Developer | Sai Sujay P | 1 Dec 2026 | _Submitted_ |

---

*Client Requirements — VriddhiFilms Studio v1.0 — 1 December 2026*
