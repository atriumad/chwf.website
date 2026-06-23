# Chick-in Waffle — New Website Design Spec
**Date:** 2026-06-23
**Project:** chwf.atrium.website
**Stack:** Next.js 16.2.9 + React 19 + Tailwind CSS 4 + TypeScript

---

## 1. Project Goal

Full website redesign for Chick-in Waffle, a fast-casual chicken & waffle restaurant with 6 locations in the Kansas City metro area.

**Primary objective:** Drive app downloads (iOS + Android) to build a loyal, rewards-driven customer base.
**Secondary objective:** Drive online orders via Toast Tab integration.
**Positioning goal:** Compete visually and experientially with major fast food chains (KFC, McDonald's) while maintaining a bold, youthful, Gen Z identity.

---

## 2. Brand Foundation

**Client:** Chick-in Waffle
**Founded:** 2019 by Dennis & Sara (Kansas City)
**Mission:** "Make EVERY DAY a better day by putting a smile on a face."
**Values:** Integrity, Inclusivity, Teamwork, Excellence, Kindness, No Shortcuts
**Voice:** Casual, energetic, provocative, crave-inducing. ALL CAPS headlines, short punchy phrases.

**Key taglines (use freely in copy):**
- NO SHORTCUTS JUST REAL FOOD
- WAFFLY GOOD CHICKEN
- HITS DIFFERENT SO ADDICTIVE BEST IN TOWN
- CRAVE IT LOVE IT REPEAT
- Built Different

---

## 3. Visual Identity

### 3.1 Color Palette

| Token | Hex | Usage |
|---|---|---|
| `--chwf-black` | `#0D0D0D` | Hero backgrounds, nav, footer, alternating dark sections |
| `--chwf-yellow` | `#FFD000` | Primary CTA buttons, stats section, location strip, highlights |
| `--chwf-red` | `#E8250D` | Accent, urgency, Our Story section, error states |
| `--chwf-cream` | `#FFF5E1` | Warm alternating sections (menu highlight, catering) |
| `--chwf-orange` | `#FF6B1A` | Food photography accent, hover bridges between red/yellow |
| `--chwf-white` | `#FAFAFA` | Body text on dark backgrounds |

**Rule:** Never use pure white (`#FFFFFF`) as a section background. Backgrounds are always `--chwf-black`, `--chwf-yellow`, or `--chwf-cream`. Sections alternate to create visual rhythm.

**Grain overlay:** 5% opacity noise texture on all dark sections — adds depth, prevents flat appearance.

### 3.2 Typography

| Role | Font | Size | Weight | Notes |
|---|---|---|---|---|
| Display | Anton | 96–120px | 400 (inherently heavy) | ALL CAPS, line-height 0.9 |
| H1 | Anton | 72px | 400 | ALL CAPS, line-height 0.95 |
| H2 | Anton | 48px | 400 | ALL CAPS |
| H3 | Barlow Condensed | 32px | 700 | Title case |
| Body | Inter | 16px | 400 | line-height 1.6 |
| Small | Inter | 14px | 400 | |
| Label | Anton | 12px | 400 | ALL CAPS, letter-spacing 4px |

Fonts loaded via `next/font/google` — zero layout shift, self-hosted by Next.js.

### 3.3 Mascot

The rooster mascot is used as a graphic design element: cropped, duotone (black + yellow), large scale. Not as a friendly cartoon — as a bold brand mark.

---

## 4. Site Architecture

### 4.1 Routes

```
/                    Home
/menu                Menu index (all categories)
/menu/[category]     Category detail (loaded-fries, tender-combo, etc.)
/locations           All 6 KC metro locations
/our-story           Brand story — Dennis & Sara origin
/news                Blog/news index
/news/[slug]         Individual article (MDX)
/careers             Open positions
/catering            Catering inquiry
/contact             General contact
```

### 4.2 Home Page Sections

| Order | Section | Background | Key Content |
|---|---|---|---|
| 1 | Hero | `--chwf-black` | "WAFFLY GOOD CHICKEN" 120px Anton, full-bleed food photo, Download App CTA (primary) + Order Online (secondary) |
| 2 | Stats Bar | `--chwf-yellow` | 3 stats in Anton black: [CLIENT TO PROVIDE: total customers] Happy Customers / [CLIENT TO PROVIDE: waffles served] Waffles Served / 6 Locations |
| 3 | Menu Highlight | `--chwf-cream` | 4 category cards with food photography, hover reveals yellow overlay |
| 4 | App Download | `--chwf-black` | Styled phone frame mockup (CSS, not 3D render) with app screenshot inside, Rewards program benefits, iOS + Android download buttons, QR code on desktop |
| 5 | Our Story Tease | `--chwf-red` | "Started small. Built different." — photo of founders, link to /our-story |
| 6 | Locations Strip | `--chwf-yellow` | Map embed + 6 locations list, Find Nearest CTA |
| 7 | Social Feed | `--chwf-black` | Instagram/TikTok grid embed, @chick_in_waffle_co |
| 8 | Footer | `--chwf-black` | Logo, nav links, App Store/Google Play badges, social icons, legal |

---

## 5. Component System

### 5.1 Buttons

| Variant | Background | Text | Border | Border-radius |
|---|---|---|---|---|
| Primary | `--chwf-yellow` | `--chwf-black` | none | 0px (square) |
| Secondary | transparent | `--chwf-yellow` | 2px `--chwf-yellow` | 0px |
| Danger | `--chwf-red` | `--chwf-white` | none | 0px |
| Ghost | transparent | current color | none | 0px, underline on hover |

Padding: `20px 40px` desktop / `16px 28px` mobile. Font: Anton Label scale (12–14px, letter-spacing 4px, ALL CAPS).

**Square corners are intentional** — differentiates from generic fast food, aligns with streetwear aesthetic.

### 5.2 Menu Cards

- Aspect ratio: 4/3
- Image: `next/image`, object-fit cover, no border
- Hover: yellow overlay 80% opacity + dish name in Anton black
- Transition: 200ms ease-out, `scale(1.02)`
- No shadows — flat + bold

### 5.3 Navigation

- Position: sticky top, z-index 100
- Background: `--chwf-black` 95% opacity + `backdrop-filter: blur(8px)`
- Layout: logo left / links center / "Order Now" button right
- Mobile: hamburger icon → full-screen drawer, `--chwf-black`, links in Anton 48px

### 5.4 Animations

- Hero text: stagger entrance — `translateY(40px) opacity(0)` → natural, 400ms, 60ms delay between lines
- Scroll sections: Intersection Observer fade-in — no external animation library
- Hover states: always 200ms max — fast = energetic
- No auto-playing videos or heavy GSAP — performance first

---

## 6. Integrations & Data

### 6.1 App Download (Primary CTA)
- Direct links: App Store URL + Google Play URL (CLIENT TO PROVIDE before launch)
- Mobile smart detection: show correct store link based on user agent
- Desktop: QR code component pointing to universal branch link

### 6.2 Online Ordering (Secondary CTA)
- External link to Toast Tab ordering portal
- Each location has its own individual ordering URL
- "Order Now" persistent in navigation

### 6.3 Locations Data
- Static file: `data/locations.ts`
- Fields per location: `id`, `name`, `address`, `city`, `zip`, `phone`, `hours`, `orderingUrl`, `lat`, `lng`
- Map: Google Maps embed (static, no JS SDK required)

### 6.4 News/Blog
- MDX files in `/content/news/`
- Frontmatter: `title`, `date`, `slug`, `excerpt`, `image`, `author`
- Routes generated via `generateStaticParams` — fully static

### 6.5 Forms
- Contact + Catering: React Hook Form → Next.js API route → Resend (email delivery)
- Mailing list: Mailchimp or Klaviyo API route
- Validation: client-side inline with `--chwf-red` error states

### 6.6 SEO
- `generateMetadata()` per page
- OG images: Next.js `ImageResponse` dynamic generation
- JSON-LD: `Restaurant` schema on home + location pages
- `sitemap.xml`: auto-generated via `next-sitemap` or built-in Next.js sitemap route

---

## 7. Performance Targets

| Metric | Target |
|---|---|
| Lighthouse Performance | 95+ |
| Lighthouse Accessibility | 95+ |
| Lighthouse SEO | 100 |
| LCP | < 2.5s |
| CLS | < 0.1 |

All images via `next/image` (WebP, lazy load, blur placeholder). Fonts via `next/font`. Zero render-blocking resources.

---

## 8. Error Handling

| Scenario | Behavior |
|---|---|
| 404 | Branded page: `--chwf-black`, "LOST? WE GOT YOU." in Anton, link to /menu |
| Map embed failure | Fallback: address in plain text, Google Maps link |
| Form submission error | Inline red error message, retry button |
| Broken image | Yellow background placeholder + brand icon |
| JS disabled | All content readable — animations degrade gracefully |

---

## 9. Testing & Deployment

**Testing:**
- `next build` must pass clean — no type errors, no lint errors
- Smoke test: all 10 routes render without crash
- Lighthouse CI baseline on first deploy
- Cross-browser: Chrome, Safari, Firefox desktop + iOS Safari + Android Chrome mobile

**Deployment:**
- Platform: Vercel
- Preview deploys: automatic per PR
- Environment variables: `APP_STORE_URL`, `GOOGLE_PLAY_URL`, `GOOGLE_MAPS_KEY`, `RESEND_API_KEY`, `MAILCHIMP_API_KEY`

---

## 10. Out of Scope (Phase 1)

- Rewards program UI (links to external Toast Tab Rewards)
- Franchise inquiry flow
- Online menu ordering embedded (links to Toast Tab)
- Multi-language support
- CMS integration (content managed via MDX + data files)
