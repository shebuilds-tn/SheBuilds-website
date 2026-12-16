# Contributions & Feature Summary — SheBuilds Tamil Nadu Website

This document details all UI/UX updates, design-system changes, content updates, and new interactive features implemented on branch `improve-shebuilds-website` (`SuganthiGanesan/SheBuilds-website`), compared against `main`.

---

## Table of Contents

1. [Color System, Typography & Layout Alignment](#1-color-system-typography--layout-alignment)
2. [Hero Section Redesign](#2-hero-section-redesign)
3. [About Us, Impact Stats, Our Journey & Community Moments](#3-about-us-impact-stats-our-journey--community-moments)
4. [Join Us & Interactive 2026 Chapter Pass Generator](#4-join-us--interactive-2026-chapter-pass-generator)
5. [Events Section & Interactive IST Calendar](#5-events-section--interactive-ist-calendar)
6. [New Section: Community Voices (LinkedIn Reflections)](#6-new-section-community-voices-linkedin-reflections)
7. [Blogs Section & Custom Neobrutalist Cover Artwork](#7-blogs-section--custom-neobrutalist-cover-artwork)
8. [Merch Showcase & Storefront Enhancements](#8-merch-showcase--storefront-enhancements)
9. [Partners & Sponsors Interactive Directory](#9-partners--sponsors-interactive-directory)
10. [Footer: Community Sticky Wall, Follow Us & Contact Us](#10-footer-community-sticky-wall-follow-us--contact-us)
11. [Verification & Build Checks](#11-verification--build-checks)

---

## 1. Color System, Typography & Layout Alignment

**Files:** `src/index.css`, `src/main.jsx`, `src/pages/About.css`, `src/components/Navbar.jsx`, `src/components/Layout.jsx`, `src/App.jsx`

- **Cohesive Blush-Pink Neobrutalist Palette (`src/index.css`):**
  - Replaced the original cream/red-teal site palette with a pink canvas paired with pastel accents while keeping strict `border-2 border-ink` borders and hard offset shadows (`--shadow-brutal-sm`, `--shadow-brutal`, `--shadow-brutal-lg`):
    - `--color-background`: `#FFD8F0` (Lace pink page canvas)
    - `--color-surface`: `#FFCFF1` (Shampoo pink cards & controls)
    - `--color-primary`: `#A94064` (Rouge pink headings & primary CTAs; `--color-primary-dark: #915F6D`)
    - `--color-crimson`: `#8E1529` (Deep maroon display text for Hero heading & caption banner)
    - `--color-pink`: `#E0218A` (Barbie pink highlights & alert tone)
    - `--color-accent`: `#A8E0A0` (Light green active pills & primary accent)
    - `--color-accent-alt`: `#FFAD75` (Warm orange cards & hover states)
    - `--color-brown`: `#F7D560` (Sunny yellow badges, cards & notes)
    - `--color-sky`: `#8AD6F8` (Sky blue cards & headers)
    - `--color-plum`: `#FBA0E3` (Lavender rose pink variant)
    - `--color-ink`: `#29212A` & `--color-muted`: `#54414D`
- **Scoped Merch Store Palette:** Preserved the original cream (`#FFFBF2`), white (`#FFFFFF`), maroon (`#80182E`), coral (`#FF7668`), and teal (`#4BC3C7`) Merch tokens under `.merch-theme` and `--color-merch-*` so the Merch showcase and `/merch` storefront retain their dedicated brand styling.
- **Typography:** Added `@fontsource-variable/plus-jakarta-sans` in `src/main.jsx` alongside `Space Grotesk Variable`, and updated About copy styling in `src/pages/About.css` with higher-contrast dark ink (`#29212A`) and heavier weights (`600`/`700`/`800`).
- **Site-Wide Horizontal Rail:** Standardized alignment across `Navbar`, `Hero`, `About`, `Journey`, `Gallery`, `Join Us`, `Events`, `Community Voices`, `Blogs`, `Merch`, `Partners`, and `Footer` using a shared `.site-container` (`90rem` max width with responsive `1rem` / `1.5rem` / `3rem` side padding).

---

## 2. Hero Section Redesign

**Files:** `src/sections/home/Hero.jsx`, `hero_final.mp4`

- **Updated Display Heading & Tagline:** Styled `SheBuilds` in deep maroon (`text-crimson`) above `TAMILNADU`, followed by the two-line tagline:
  - *"Where women build. Where ideas grow."*
  - *"A community where women in technology connect, learn, collaborate and grow together."*
- **Framed Video Region:** Replaced the static hero illustration with `hero_final.mp4` inside a responsive 16:9 container (`aspect-video`, `autoPlay`, `muted`, `loop`, `playsInline`, `disablePictureInPicture`).
- **Caption Banner:** Added a transparent, text-fitted bordered caption card below the video displaying:
  - *"A woman's journey changes through education, career, family and motherhood, but her dreams and ambitions never stop."*

![Hero Section](docs/screenshots/01-hero.webp)

---

## 3. About Us, Impact Stats, Our Journey & Community Moments

**Files:** `src/pages/About.jsx`, `src/pages/About.css`, `src/sections/about/Stats.jsx`, `src/sections/about/Stats.css`, `src/sections/about/Journey.jsx`, `src/sections/about/Journey.css`, `src/sections/about/TimelineItem.jsx`, `src/sections/about/Gallery.jsx`, `src/sections/about/Gallery.css`

- **About Us & Stats (`About.jsx`, `Stats.jsx`):**
  - Placed the *"Bridging Gaps, Breaking Barriers / Built by Her, Backed by Boldness"* banner centered above the 6-card `Stats` grid (`10,000+ Community Members`, `5 Regional Chapters`, `50,000+ Challenge Participations`, `45+ In-Person Meetups`, `500+ Projects Built`, `₹12L Grant Support`).
  - Colored the 6 stat cards across green, orange, yellow, sky blue, and pink tokens.

![About Us and Stats](docs/screenshots/02-about-stats.webp)

- **Our Journey (`Journey.jsx`, `Journey.css`, `TimelineItem.jsx`):**
  - Removed `"Read more"` truncation so all milestone descriptions fit cleanly inside their respective cards across 2024–2027.
  - Added an interactive click-to-open detail modal for each milestone with keyboard `Escape` support, Previous/Next navigation, and reveal animations.

![Our Journey Timeline](docs/screenshots/03-journey-gallery.webp)

- **Community Moments Gallery (`Gallery.jsx`, `Gallery.css`):**
  - Added a `"View all moments"` button opening a full gallery grid modal, plus click-to-zoom lightbox viewing for individual event photos with `Escape` and `ArrowLeft`/`ArrowRight` keyboard navigation.

![Community Moments Gallery](docs/screenshots/03b-gallery.webp)

---

## 4. Join Us & Interactive 2026 Chapter Pass Generator

**Files:** `src/sections/joinus/JoinUsContent.jsx`, `src/sections/joinus/JoinUsContent.css`, `src/sections/joinus/JoinPuzzle.css`, `src/sections/joinus/ChapterPass.jsx`, `src/sections/joinus/ChapterPass.css`

- **4-Piece Interlocking Join Puzzle:** Styled the 4 puzzle tiles (`Speaker`, `Volunteer`, `Sponsor`, `Chapter Builder`) in light green, warm orange, sunny yellow, and sky blue.
- **New Interactive Feature — Chapter Pass (`ChapterPass.jsx`):**
  - Renders a flippable `SheBuilds Chennai — 2026 CHAPTER PASS` preview card beside the puzzle with a deterministic pass ID (`SBC-CHN-XXXX`) generated from the member's name.
  - Clicking the card opens a customizer modal allowing members to:
    - Enter their display name
    - Choose a role (`Builder`, `Speaker`, `Mentor`, `Volunteer`)
    - Choose a builder track (`AI & Data`, `Full-Stack & Cloud`, `UI/UX & Design`, `Open Source`, `First-Time Builder`)
    - Switch between 3 card finishes (`Rouge Fandango`, `Pink Pearl`, `Sunny Lotus`)
  - Includes **Flip Card**, **Download Pass** (client-side HTML5 `<canvas>` export at `1000×632` PNG), and **Tag SheBuilds** (LinkedIn share flow) buttons.

![Join Us and Chapter Pass](docs/screenshots/04-join-us-chapter-pass.webp)

---

## 5. Events Section & Interactive IST Calendar

**Files:** `src/sections/events/Events.jsx`, `src/sections/events/EventCard.jsx`, `src/sections/events/EventCarousel.jsx`, `src/sections/events/EventsCalendar.jsx`, `src/sections/events/EventsCalendar.css`, `src/sections/events/eventDates.js`, `src/sections/events/EventsTimeline.jsx`, `src/sections/events/EventsTimeline.css`, `src/pages/AllEvents.jsx`

- **Simplified Filter Bar (`Events.jsx`):** Streamlined home Events filters to 3 status pills (`Upcoming`, `Completed`, `Collaborated`) alongside `View all events →`.
- **Carousel Alignment (`EventCarousel.jsx`):** Moved navigation controls and pagination dots below the carousel track so event cards align flush left with the `Events` heading and top-align with the calendar.
- **New Interactive Feature — Events Calendar (`EventsCalendar.jsx`):**
  - Monthly calendar rendered alongside the carousel, automatically expanding single-day and multi-day events in IST (`Asia/Kolkata`).
  - Highlights **Completed** (Sky Blue) and **Upcoming** (Rouge) dates and syncs the displayed month when switching status filters.
  - Clicking any marked date reveals the event's title, venue, full description, and registration/source link below the calendar.

![Events and Interactive Calendar](docs/screenshots/05-events-calendar.webp)

---

## 6. New Section: Community Voices (LinkedIn Reflections)

**Files:** `src/sections/voices/CommunityVoices.jsx`, `src/data/communityVoices.js`, `src/pages/Home.jsx`

- **New Homepage Section:** Placed immediately after `Events` on `Home.jsx` (`#community-voices`).
- **Clickable Attendee Cards:** Features a Sunny Yellow subtitle banner and 3 pastel-toned testimonial cards (`Keerthana K`, `Swetha Rajesh`, `Yamini Sivakumar`) linking directly to each attendee's original LinkedIn post.
- **Share Experience Strip:** Includes a `"Share your experience with us"` banner below the cards with:
  - `Share on LinkedIn ↗` button
  - `Send us your post ↗` button opening a pre-filled Gmail compose draft to `team@shebuildschennai.in`.

![Community Voices](docs/screenshots/06-community-voices.webp)

---

## 7. Blogs Section & Custom Neobrutalist Cover Artwork

**Files:** `src/sections/blogs/Blogs.jsx`, `src/sections/blogs/Blogs.css`, `src/content/blogs/*.md`, `src/content/blogs/images/*.webp`

- **Cleaner Homepage Layout (`Blogs.jsx`, `Blogs.css`):** Removed the search input and category filter chips from the homepage `Blogs` section (while preserving full filtering on `/blogs/all`) and aligned `Latest Articles` flush left with the Blogs hero banner.
- **Custom Cover Artwork (`src/content/blogs/images/`):** Added matching `1200×620` neobrutalist `.webp` cover illustrations (pink graph-paper grid, dark ink outlines, hard offset drop shadows) and updated frontmatter `cover` & `coverAlt` fields for:
  - `design-principles-are-bets.md` → `design-principles-are-bets.webp`
  - `reverse-engineering-a-web-interface.md` → `reverse-engineering-a-web-interface.webp`
  - `beyond-the-chatbot-understanding-mcp.md` → `beyond-the-chatbot-understanding-mcp.webp`
  - `every-piece-worked-the-whole-thing-didnt.md` → `every-piece-worked-the-whole-thing-didnt.webp`
  - `reverse-engineering-the-qr-code.md` → `reverse-engineering-the-qr-code.webp`

![Blogs and Custom Cover Artwork](docs/screenshots/07-blogs.webp)

---

## 8. Merch Showcase & Storefront Enhancements

**Files:** `src/sections/merch/MerchSection.jsx`, `src/merch/sampleCatalog.js`, `src/merch/store.jsx`, `src/merch/MerchVisual.jsx`, `src/merch/ProductCard.jsx`, `src/merch/merchStyles.js`, `src/pages/merch/MerchHome.jsx`, `src/pages/merch/MerchProducts.jsx`, `src/pages/merch/MerchProductDetail.jsx`, `src/pages/merch/MerchLayout.jsx`, `src/pages/merch/MerchCart.jsx`, `src/assets/merch/*.webp`

- **Scoped Visual Identity:** Kept the Merch homepage showcase and `/merch` store in the original cream, white, maroon, coral, and teal theme via `.merch-theme`.
- **Fallback Product Catalog & Assets (`sampleCatalog.js`, `store.jsx`, `src/assets/merch/`):** Added local `.webp` product images (`phone-stand.webp`, `cyber-builder-hoodie.webp`, `cyber-builder-tshirt.webp`) and a local fallback catalog so `/merch` works immediately even without `.env.local` Supabase credentials.
- **Updated Product Copy & Variants (`sampleCatalog.js`):**
  - **SheBuilds Keychain Phone Stand:** Updated the *"About this product"* copy (*"Foldable 3D-printed purple keychain phone stand embossed with SheBuilds Chennai. Pocket-sized convenience for desk setups, standup calls, and coding sprints."*) and removed the Teal option so **Purple** is the only available color.
  - **SheBuilds Cyber-Builder Hoodie:** Updated the *"About this product"* copy (*"Heavyweight 380 GSM jet-black fleece hoodie featuring the cyber-builder back print and chest emblem. Made for late-night deploys, hackathons, and women shaping tech."*) and expanded sizes to `S`, `M`, `L`, `XL`.
  - **SheBuilds Cyber-Builder T-Shirt:** Updated the *"About this product"* copy (*"Breathable 240 GSM jet-black combed cotton tee featuring the signature cyber-builder back graphic and chest emblem. Everyday comfort built for women in tech."*) and expanded sizes to `S`, `M`, `L`, `XL`.
- **Clean Storefront UI (`MerchHome.jsx`, `MerchProducts.jsx`):** Removed the placeholder preview notice banners from both Merch store pages.

![Merch Showcase](docs/screenshots/08-merch-showcase.webp)

![Merch Product Detail](docs/screenshots/11-merch-product-detail.webp)

---

## 9. Partners & Sponsors Interactive Directory

**Files:** `src/sections/partners/Partners.jsx`, `src/sections/partners/Partners.css`

- **Interactive Marquee & Directory Modal:** Upgraded `Partners.jsx` so clicking any marquee logo tile, `"See all (N)"`, or `"View all (25)"` button opens an accessible tabbed & searchable modal across all **Community Partners** (10), **Partners** (6), and **Sponsors** (9), highlighting the clicked partner/sponsor.

![Partners and Sponsors](docs/screenshots/09-partners.webp)

---

## 10. Footer: Community Sticky Wall, Follow Us & Contact Us

**Files:** `src/components/CommunityWall.jsx`, `src/components/CommunityWall.css`, `src/components/Footer.jsx`

- **New Interactive Feature — Community Sticky Wall (`CommunityWall.jsx`):**
  - Replaced `BlockGame` with a two-panel interactive sticky-note board:
    - **Left panel (Composer):** Prompt banner (*"What one message do you want to tell fellow women in this community?"*), 140-character message input, optional author input, and 5 sticky-note color selectors (`Light green`, `Warm orange`, `Sunny yellow`, `Sky blue`, `Pink`).
    - **Right panel (Wall):** Displays 4 pinned notes at a time (persisted in `localStorage` under `shebuilds-community-wall-notes-v1` alongside 4 starter community notes), supports deleting user-added notes, and includes a `View wall (N) ↗` modal showing every note on the board.
- **Restored Follow Us & Contact Us Cards (`Footer.jsx`):** Placed side-by-side cards beneath the Community Wall with `SocialLinks`, chapter email (`team@shebuildschennai.in`), sponsorship email (`connect@shebuildschennai.in`), and a `Message on WhatsApp →` CTA.

![Community Sticky Wall and Footer](docs/screenshots/10-community-wall-footer.webp)

---

## 11. Verification & Build Checks

All checks run after final edits:
- `node scripts/check-blogs.mjs` — 6 posts checked, **0 errors** (2 pre-existing `# ` heading warnings).
- `npm run build` (`prebuild` event validation + `vite build`) — **0 errors**.
- `npm run lint` (`oxlint`) — **0 errors** (2 pre-existing warnings in `src/pages/AllEvents.jsx` and `src/sections/events/EventFilters.jsx`).
