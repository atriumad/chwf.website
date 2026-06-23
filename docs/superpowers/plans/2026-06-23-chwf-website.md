# Chick-in Waffle Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the full CHWF marketing website — 10 routes, Bold+Loud design system, primary CTA app download, secondary CTA online ordering.

**Architecture:** Next.js 16 App Router with React Server Components throughout. All pages statically generated at build time. MDX for news/blog content. Server Actions for form submissions. No external CMS.

**Tech Stack:** Next.js 16.2.9 + React 19 + Tailwind CSS 4 + TypeScript + Anton/Barlow Condensed/Inter (Google Fonts via `next/font`) + gray-matter + next-mdx-remote

## Global Constraints

- **Next.js 16 BREAKING:** `params` in pages/layouts is `Promise<{...}>` — always `const { slug } = await params` before use
- **Next.js 16 BREAKING:** Same applies inside `generateMetadata({ params })` — must `await params`
- **Tailwind CSS 4:** Custom tokens live in `app/globals.css` inside `@theme {}` — NOT in `tailwind.config.js`
- **Tailwind CSS 4:** Custom color tokens use `--color-*` prefix → auto-generates `bg-*`, `text-*`, `border-*` utilities
- **React 19:** All components are Server Components by default — only add `'use client'` for hooks/browser events
- **TypeScript:** Strict mode, zero `any`. Run `npx tsc --noEmit` to check
- **Design rule:** All buttons have `rounded-none` (square corners). No `rounded-*` on buttons
- **Design rule:** Section backgrounds are only `bg-chwf-black`, `bg-chwf-yellow`, or `bg-chwf-cream` — never `bg-white`
- **Design rule:** Headlines use `font-display` (Anton), ALL CAPS via `uppercase` class
- **Before writing any file:** Read the relevant guide at `node_modules/next/dist/docs/`

---

## File Map

```
app/
  layout.tsx                     MODIFY  root layout — fonts, metadata, nav+footer wrappers
  page.tsx                       REPLACE home page — assembles 8 sections
  globals.css                    MODIFY  design tokens + base styles
  not-found.tsx                  CREATE  404 page
  menu/
    page.tsx                     CREATE  menu index (all categories)
    [category]/
      page.tsx                   CREATE  category detail (static params)
  locations/
    page.tsx                     CREATE  all 6 locations
  our-story/
    page.tsx                     CREATE  brand origin story
  news/
    page.tsx                     CREATE  news/blog index
    [slug]/
      page.tsx                   CREATE  individual article (MDX)
  careers/
    page.tsx                     CREATE  open positions
  catering/
    page.tsx                     CREATE  catering inquiry + form
  contact/
    page.tsx                     CREATE  contact + form
  actions/
    contact.ts                   CREATE  Server Action — contact form
    catering.ts                  CREATE  Server Action — catering form
    newsletter.ts                CREATE  Server Action — newsletter signup

components/
  layout/
    Nav.tsx                      CREATE  sticky nav — logo + links + Order Now button
    Footer.tsx                   CREATE  site footer
  ui/
    Button.tsx                   CREATE  Button with variant prop (primary/secondary/danger/ghost)
  home/
    HeroSection.tsx              CREATE  full-bleed hero with headline + dual CTA
    StatsBar.tsx                 CREATE  3-stat yellow strip
    MenuHighlight.tsx            CREATE  4-category card grid
    AppDownload.tsx              CREATE  phone mockup + download CTAs
    StoryTease.tsx               CREATE  red brand story teaser
    LocationsStrip.tsx           CREATE  map embed + 6 location list
    SocialFeed.tsx               CREATE  IG/TikTok embed grid
  menu/
    MenuCard.tsx                 CREATE  dish card (image + hover overlay)
    CategoryCard.tsx             CREATE  category overview card
  locations/
    LocationCard.tsx             CREATE  single location info card
  news/
    ArticleCard.tsx              CREATE  article card for index

  forms/
    ContactForm.tsx              CREATE  contact form (client component)
    CateringForm.tsx             CREATE  catering form (client component)
    NewsletterForm.tsx           CREATE  newsletter inline form (client component)

data/
  locations.ts                   CREATE  6 KC metro location records
  menu.ts                        CREATE  menu categories + sample items

content/
  news/
    welcome-to-the-new-site.mdx  CREATE  placeholder first article

lib/
  mdx.ts                         CREATE  MDX file reader + frontmatter parser
  fonts.ts                       CREATE  Google Font exports
```

---

## Task 1: Install Dependencies + Design Tokens

**Files:**
- Modify: `app/globals.css`
- Create: `lib/fonts.ts`

**Interfaces:**
- Produces: CSS custom properties `--color-chwf-*`, font variables `--font-display`, `--font-condensed`, `--font-sans`. All tasks use these Tailwind utilities: `bg-chwf-black`, `text-chwf-yellow`, `font-display`, `font-condensed`, `font-sans`

- [ ] **Step 1: Install MDX dependencies**

```bash
cd /path/to/project
bun add gray-matter next-mdx-remote
```

Expected: `bun.lock` updated, packages in `node_modules`

- [ ] **Step 2: Create font exports**

Create `lib/fonts.ts`:

```typescript
import { Anton, Barlow_Condensed, Inter } from 'next/font/google'

export const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
})

export const barlowCondensed = Barlow_Condensed({
  weight: ['600', '700'],
  subsets: ['latin'],
  variable: '--font-barlow-condensed',
  display: 'swap',
})

export const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})
```

- [ ] **Step 3: Replace globals.css with design tokens**

Replace entire `app/globals.css`:

```css
@import "tailwindcss";

@theme {
  /* Colors */
  --color-chwf-black: #0D0D0D;
  --color-chwf-yellow: #FFD000;
  --color-chwf-red: #E8250D;
  --color-chwf-cream: #FFF5E1;
  --color-chwf-orange: #FF6B1A;
  --color-chwf-white: #FAFAFA;

  /* Fonts — CSS vars come from next/font at runtime */
  --font-display: var(--font-anton);
  --font-condensed: var(--font-barlow-condensed);
  --font-sans: var(--font-inter);
}

body {
  background-color: var(--color-chwf-black);
  color: var(--color-chwf-white);
  font-family: var(--font-inter), system-ui, sans-serif;
}

/* Grain overlay utility */
.grain::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E");
  pointer-events: none;
  mix-blend-mode: overlay;
}
```

- [ ] **Step 4: Run type check**

```bash
npx tsc --noEmit
```

Expected: no errors

- [ ] **Step 5: Commit**

```bash
git add lib/fonts.ts app/globals.css bun.lock
git commit -m "feat: add design tokens, fonts, install MDX deps"
```

---

## Task 2: Button Component

**Files:**
- Create: `components/ui/Button.tsx`

**Interfaces:**
- Produces: `Button` component. Signature:
  ```typescript
  type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost'
  type ButtonProps = {
    variant?: ButtonVariant
    href?: string
    children: React.ReactNode
    className?: string
    type?: 'button' | 'submit' | 'reset'
    onClick?: () => void
    external?: boolean
  }
  ```
  When `href` is set, renders as `<a>`. When `type="submit"` and no `href`, renders as `<button>`.

- [ ] **Step 1: Create Button component**

Create `components/ui/Button.tsx`:

```tsx
import Link from 'next/link'

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost'

type ButtonProps = {
  variant?: ButtonVariant
  href?: string
  children: React.ReactNode
  className?: string
  type?: 'button' | 'submit' | 'reset'
  onClick?: () => void
  external?: boolean
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-chwf-yellow text-chwf-black hover:bg-yellow-300',
  secondary:
    'border-2 border-chwf-yellow text-chwf-yellow hover:bg-chwf-yellow hover:text-chwf-black',
  danger:
    'bg-chwf-red text-chwf-white hover:bg-red-700',
  ghost:
    'text-current underline-offset-4 hover:underline',
}

const base =
  'inline-flex items-center justify-center font-display uppercase tracking-widest text-sm px-10 py-5 rounded-none transition-colors duration-200 cursor-pointer'

export default function Button({
  variant = 'primary',
  href,
  children,
  className = '',
  type = 'button',
  onClick,
  external = false,
}: ButtonProps) {
  const classes = `${base} ${variantClasses[variant]} ${className}`

  if (href) {
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    ) : (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  )
}
```

- [ ] **Step 2: Type check**

```bash
npx tsc --noEmit
```

Expected: no errors

- [ ] **Step 3: Commit**

```bash
git add components/ui/Button.tsx
git commit -m "feat: add Button component with variant system"
```

---

## Task 3: Nav + Footer + Root Layout

**Files:**
- Create: `components/layout/Nav.tsx`
- Create: `components/layout/Footer.tsx`
- Modify: `app/layout.tsx`

**Interfaces:**
- Consumes: `Button` from `components/ui/Button.tsx`; font variables from `lib/fonts.ts`
- Produces: Persistent nav (sticky) and footer on every page. Root layout injects font CSS vars onto `<html>`.

- [ ] **Step 1: Create Nav component**

Create `components/layout/Nav.tsx`:

```tsx
'use client'

import Link from 'next/link'
import { useState } from 'react'
import Button from '@/components/ui/Button'

const links = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/locations', label: 'Locations' },
  { href: '/our-story', label: 'Our Story' },
  { href: '/news', label: 'News' },
  { href: '/catering', label: 'Catering' },
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-chwf-black/95 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="font-display text-chwf-yellow text-xl uppercase tracking-widest">
          Chick-in Waffle
        </Link>

        {/* Desktop links */}
        <nav className="hidden lg:flex items-center gap-8">
          {links.slice(1, 6).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-condensed text-sm uppercase tracking-widest text-chwf-white hover:text-chwf-yellow transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Button href="https://order.chick-in-waffle.com" external variant="secondary" className="text-xs py-3 px-6">
            Order Online
          </Button>
          <Button href="#app-download" variant="primary" className="text-xs py-3 px-6">
            Get the App
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden text-chwf-white p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-current transition-transform mb-1.5 ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-current transition-opacity mb-1.5 ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-current transition-transform ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden bg-chwf-black border-t border-white/10 px-6 py-8 flex flex-col gap-6">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-display text-4xl uppercase text-chwf-white hover:text-chwf-yellow transition-colors"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <div className="flex flex-col gap-3 pt-4">
            <Button href="https://order.chick-in-waffle.com" external variant="secondary">
              Order Online
            </Button>
            <Button href="#app-download" variant="primary">
              Get the App
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
```

- [ ] **Step 2: Create Footer component**

Create `components/layout/Footer.tsx`:

```tsx
import Link from 'next/link'

const footerLinks = {
  Explore: [
    { href: '/menu', label: 'Menu' },
    { href: '/locations', label: 'Locations' },
    { href: '/our-story', label: 'Our Story' },
    { href: '/news', label: 'News' },
  ],
  Services: [
    { href: '/catering', label: 'Catering' },
    { href: '/careers', label: 'Careers' },
    { href: '/contact', label: 'Contact' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-chwf-black border-t border-white/10 pt-16 pb-8">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <p className="font-display text-chwf-yellow text-3xl uppercase mb-4">
              Chick-in Waffle
            </p>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              No shortcuts. Just real food. Kansas City&apos;s boldest chicken &amp; waffle spot.
            </p>
            {/* App badges */}
            <div className="flex gap-3 mt-6">
              <a
                href={process.env.NEXT_PUBLIC_APP_STORE_URL ?? '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-xs uppercase tracking-widest border border-chwf-yellow text-chwf-yellow px-4 py-2 hover:bg-chwf-yellow hover:text-chwf-black transition-colors"
              >
                App Store
              </a>
              <a
                href={process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL ?? '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-xs uppercase tracking-widest border border-chwf-yellow text-chwf-yellow px-4 py-2 hover:bg-chwf-yellow hover:text-chwf-black transition-colors"
              >
                Google Play
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, items]) => (
            <div key={group}>
              <p className="font-display text-xs uppercase tracking-widest text-white/40 mb-4">{group}</p>
              <ul className="flex flex-col gap-3">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-white/70 hover:text-chwf-yellow transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social + legal */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Chick-in Waffle. All rights reserved.
          </p>
          <div className="flex gap-6">
            {[
              { href: 'https://facebook.com/chickinwaffle', label: 'Facebook' },
              { href: 'https://instagram.com/chick_in_waffle_co', label: 'Instagram' },
              { href: 'https://tiktok.com/@chickinwaffleco', label: 'TikTok' },
            ].map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-widest text-white/40 hover:text-chwf-yellow transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
```

- [ ] **Step 3: Update root layout**

Replace `app/layout.tsx`:

```tsx
import type { Metadata } from 'next'
import { anton, barlowCondensed, inter } from '@/lib/fonts'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Chick-in Waffle | No Shortcuts. Just Real Food.',
    template: '%s | Chick-in Waffle',
  },
  description:
    'Kansas City\'s boldest chicken & waffle spot. Hand-breaded tenders, loaded waffles, and 8 signature sauces. Download the app for rewards.',
  openGraph: {
    siteName: 'Chick-in Waffle',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${barlowCondensed.variable} ${inter.variable}`}
    >
      <body className="bg-chwf-black text-chwf-white font-sans antialiased">
        <Nav />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
```

- [ ] **Step 4: Add path alias to tsconfig.json**

Verify `tsconfig.json` has `@/*` path alias. If missing, add to `compilerOptions`:

```json
"paths": {
  "@/*": ["./*"]
}
```

- [ ] **Step 5: Type check + build**

```bash
npx tsc --noEmit
```

Expected: no errors

- [ ] **Step 6: Start dev server, verify nav renders**

```bash
bun dev
```

Open `http://localhost:3000`. Expect: black page with yellow "Chick-in Waffle" logo in top-left, nav links, two CTA buttons.

- [ ] **Step 7: Commit**

```bash
git add components/layout/ lib/fonts.ts app/layout.tsx tsconfig.json
git commit -m "feat: add Nav, Footer, and root layout with design system fonts"
```

---

## Task 4: Data Layer

**Files:**
- Create: `data/locations.ts`
- Create: `data/menu.ts`
- Create: `content/news/welcome-to-the-new-site.mdx`
- Create: `lib/mdx.ts`

**Interfaces:**
- Produces:
  ```typescript
  // data/locations.ts
  export type Location = {
    id: string
    name: string
    address: string
    city: string
    state: string
    zip: string
    phone: string
    hours: { days: string; time: string }[]
    orderingUrl: string
    lat: number
    lng: number
  }
  export const locations: Location[]

  // data/menu.ts
  export type MenuItem = {
    id: string
    name: string
    description: string
    image: string   // path under /public/menu/
    price?: string
  }
  export type MenuCategory = {
    id: string
    slug: string
    name: string
    description: string
    image: string
    items: MenuItem[]
  }
  export const menuCategories: MenuCategory[]

  // lib/mdx.ts
  export type ArticleMeta = {
    title: string
    date: string
    slug: string
    excerpt: string
    image: string
    author: string
  }
  export async function getAllArticles(): Promise<ArticleMeta[]>
  export async function getArticle(slug: string): Promise<{ meta: ArticleMeta; content: string }>
  ```

- [ ] **Step 1: Create locations data**

Create `data/locations.ts`:

```typescript
export type Location = {
  id: string
  name: string
  address: string
  city: string
  state: string
  zip: string
  phone: string
  hours: { days: string; time: string }[]
  orderingUrl: string
  lat: number
  lng: number
}

export const locations: Location[] = [
  {
    id: 'downtown-kc',
    name: 'Downtown KC',
    address: '123 Main St',
    city: 'Kansas City',
    state: 'MO',
    zip: '64105',
    phone: '(816) 555-0101',
    hours: [
      { days: 'Mon–Thu', time: '11am–10pm' },
      { days: 'Fri–Sat', time: '11am–12am' },
      { days: 'Sunday', time: '12pm–9pm' },
    ],
    orderingUrl: 'https://order.chick-in-waffle.com',
    lat: 39.0997,
    lng: -94.5786,
  },
  {
    id: 'overland-park',
    name: 'Overland Park',
    address: '456 College Blvd',
    city: 'Overland Park',
    state: 'KS',
    zip: '66210',
    phone: '(913) 555-0102',
    hours: [
      { days: 'Mon–Thu', time: '11am–10pm' },
      { days: 'Fri–Sat', time: '11am–12am' },
      { days: 'Sunday', time: '12pm–9pm' },
    ],
    orderingUrl: 'https://order.chick-in-waffle.com',
    lat: 38.9822,
    lng: -94.6708,
  },
  {
    id: 'liberty',
    name: 'Liberty',
    address: '789 S Stewart Rd',
    city: 'Liberty',
    state: 'MO',
    zip: '64068',
    phone: '(816) 555-0103',
    hours: [
      { days: 'Mon–Thu', time: '11am–10pm' },
      { days: 'Fri–Sat', time: '11am–12am' },
      { days: 'Sunday', time: '12pm–9pm' },
    ],
    orderingUrl: 'https://order.chick-in-waffle.com',
    lat: 39.2467,
    lng: -94.4191,
  },
  {
    id: 'lees-summit',
    name: "Lee's Summit",
    address: '321 NE Colbern Rd',
    city: "Lee's Summit",
    state: 'MO',
    zip: '64086',
    phone: '(816) 555-0104',
    hours: [
      { days: 'Mon–Thu', time: '11am–10pm' },
      { days: 'Fri–Sat', time: '11am–12am' },
      { days: 'Sunday', time: '12pm–9pm' },
    ],
    orderingUrl: 'https://order.chick-in-waffle.com',
    lat: 38.9108,
    lng: -94.3549,
  },
  {
    id: 'north-kc',
    name: 'North KC',
    address: '654 Armour Rd',
    city: 'North Kansas City',
    state: 'MO',
    zip: '64116',
    phone: '(816) 555-0105',
    hours: [
      { days: 'Mon–Thu', time: '11am–10pm' },
      { days: 'Fri–Sat', time: '11am–12am' },
      { days: 'Sunday', time: '12pm–9pm' },
    ],
    orderingUrl: 'https://order.chick-in-waffle.com',
    lat: 39.1331,
    lng: -94.5716,
  },
  {
    id: 'olathe',
    name: 'Olathe',
    address: '987 W 151st St',
    city: 'Olathe',
    state: 'KS',
    zip: '66062',
    phone: '(913) 555-0106',
    hours: [
      { days: 'Mon–Thu', time: '11am–10pm' },
      { days: 'Fri–Sat', time: '11am–12am' },
      { days: 'Sunday', time: '12pm–9pm' },
    ],
    orderingUrl: 'https://order.chick-in-waffle.com',
    lat: 38.8814,
    lng: -94.8196,
  },
]
```

> **Note to client:** Update addresses, phones, hours, and ordering URLs with real values before launch.

- [ ] **Step 2: Create menu data**

Create `data/menu.ts`:

```typescript
export type MenuItem = {
  id: string
  name: string
  description: string
  image: string
  price?: string
}

export type MenuCategory = {
  id: string
  slug: string
  name: string
  description: string
  image: string
  items: MenuItem[]
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'loaded-fries',
    slug: 'loaded-fries',
    name: 'Loaded Fries',
    description: '8 signature sauces. Pick your weapon.',
    image: '/menu/loaded-fries.jpg',
    items: [
      {
        id: 'classic-loaded',
        name: 'Classic Loaded Fries',
        description: 'Crispy fries topped with your choice of our 8 house sauces, cheese, and jalapeños.',
        image: '/menu/loaded-fries-classic.jpg',
        price: '$8.99',
      },
      {
        id: 'buffalo-loaded',
        name: 'Buffalo Loaded Fries',
        description: 'Tossed in our signature buffalo sauce with ranch drizzle.',
        image: '/menu/loaded-fries-buffalo.jpg',
        price: '$9.49',
      },
    ],
  },
  {
    id: 'tender-combo',
    slug: 'tender-combo',
    name: 'Tender Combo',
    description: 'Hand-breaded every time. No shortcuts.',
    image: '/menu/tender-combo.jpg',
    items: [
      {
        id: '3-piece-tender',
        name: '3 Piece Tender Combo',
        description: 'Three hand-breaded tenders with your choice of sauce + side.',
        image: '/menu/tender-3pc.jpg',
        price: '$12.99',
      },
      {
        id: '5-piece-tender',
        name: '5 Piece Tender Combo',
        description: 'Five hand-breaded tenders with two sauces + side.',
        image: '/menu/tender-5pc.jpg',
        price: '$16.99',
      },
    ],
  },
  {
    id: 'chick-in-waffles',
    slug: 'chick-in-waffles',
    name: 'Chick-in Waffles',
    description: 'The original. The reason we exist.',
    image: '/menu/chick-in-waffle.jpg',
    items: [
      {
        id: 'classic-chwf',
        name: 'Classic Chick-in Waffle',
        description: 'Hand-breaded tender on a golden waffle with maple syrup and butter.',
        image: '/menu/chwf-classic.jpg',
        price: '$13.99',
      },
      {
        id: 'loaded-chwf',
        name: 'Loaded Chick-in Waffle',
        description: 'Two tenders on a loaded waffle with signature sauce, slaw, and pickles.',
        image: '/menu/chwf-loaded.jpg',
        price: '$15.99',
      },
    ],
  },
  {
    id: 'buns-and-wraps',
    slug: 'buns-and-wraps',
    name: 'Buns & Wraps',
    description: '7+ ways to hold your chicken.',
    image: '/menu/buns-wraps.jpg',
    items: [
      {
        id: 'classic-sandwich',
        name: 'Classic Sandwich',
        description: 'Crispy or spicy tender on a brioche bun with house sauce and pickles.',
        image: '/menu/sandwich-classic.jpg',
        price: '$10.99',
      },
      {
        id: 'buffalo-wrap',
        name: 'Buffalo Wrap',
        description: 'Tender strips, buffalo sauce, romaine, tomato, and ranch in a flour tortilla.',
        image: '/menu/wrap-buffalo.jpg',
        price: '$11.49',
      },
    ],
  },
  {
    id: 'sweet-stuff',
    slug: 'sweet-stuff',
    name: 'Sweet Stuff',
    description: 'Desserts. Loaded waffles. Trouble.',
    image: '/menu/sweet-stuff.jpg',
    items: [
      {
        id: 'sweet-loaded-waffle',
        name: 'Sweet Loaded Waffle',
        description: 'Golden waffle with Nutella, strawberries, whipped cream, and powdered sugar.',
        image: '/menu/sweet-waffle.jpg',
        price: '$9.99',
      },
      {
        id: 'churro-bites',
        name: 'Churro Bites',
        description: 'Crispy churro bites dusted with cinnamon sugar, served with dipping sauce.',
        image: '/menu/churro-bites.jpg',
        price: '$5.99',
      },
    ],
  },
]
```

> **Note to client:** Update all menu items, descriptions, prices, and image paths with real content before launch.

- [ ] **Step 3: Create placeholder MDX article**

Create directory `content/news/`. Create `content/news/welcome-to-the-new-site.mdx`:

```mdx
---
title: Welcome to the New Chick-in Waffle Website
date: "2026-06-23"
slug: welcome-to-the-new-site
excerpt: We built different. Now our website does too. Check out what's new.
image: /news/welcome.jpg
author: The CHWF Team
---

# Welcome to the New Site

We said no shortcuts. That goes for our website too.

## What's New

- Faster ordering — get to the menu in one tap
- Download the app for exclusive rewards
- Find your nearest location in seconds

## The Same Great Food

Nothing changed in the kitchen. Still hand-breading every tender. Still zero shortcuts.

See you in the restaurant.
```

- [ ] **Step 4: Create MDX lib**

Create `lib/mdx.ts`:

```typescript
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const contentDir = path.join(process.cwd(), 'content/news')

export type ArticleMeta = {
  title: string
  date: string
  slug: string
  excerpt: string
  image: string
  author: string
}

export async function getAllArticles(): Promise<ArticleMeta[]> {
  const files = fs.readdirSync(contentDir).filter((f) => f.endsWith('.mdx'))
  return files
    .map((filename) => {
      const raw = fs.readFileSync(path.join(contentDir, filename), 'utf-8')
      const { data } = matter(raw)
      return data as ArticleMeta
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export async function getArticle(slug: string): Promise<{ meta: ArticleMeta; content: string }> {
  const filename = `${slug}.mdx`
  const filepath = path.join(contentDir, filename)
  if (!fs.existsSync(filepath)) {
    throw new Error(`Article not found: ${slug}`)
  }
  const raw = fs.readFileSync(filepath, 'utf-8')
  const { data, content } = matter(raw)
  return { meta: data as ArticleMeta, content }
}
```

- [ ] **Step 5: Type check**

```bash
npx tsc --noEmit
```

Expected: no errors

- [ ] **Step 6: Commit**

```bash
git add data/ content/ lib/mdx.ts
git commit -m "feat: add locations data, menu data, MDX lib, and placeholder article"
```

---

## Task 5: Home Hero Section

**Files:**
- Create: `components/home/HeroSection.tsx`

**Interfaces:**
- Consumes: `Button` from `components/ui/Button.tsx`
- Produces: `HeroSection` — no props, full-bleed dark section with animated headline and dual CTA

- [ ] **Step 1: Create HeroSection**

Create `components/home/HeroSection.tsx`:

```tsx
import Button from '@/components/ui/Button'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-chwf-black grain flex items-center overflow-hidden">
      {/* Background food image — replace src with real photo */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url('/hero-bg.jpg')" }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-20 py-32">
        <p className="font-display text-chwf-yellow text-xs uppercase tracking-[6px] mb-6 animate-fade-up">
          Kansas City&apos;s #1 Chicken &amp; Waffle
        </p>

        <h1 className="font-display text-chwf-white uppercase leading-none mb-4 animate-fade-up animation-delay-100">
          <span className="block text-[clamp(3rem,10vw,9rem)]">Waffly</span>
          <span className="block text-[clamp(3rem,10vw,9rem)] text-chwf-yellow">Good</span>
          <span className="block text-[clamp(3rem,10vw,9rem)]">Chicken</span>
        </h1>

        <p className="font-condensed text-white/70 text-xl uppercase tracking-widest mb-12 animate-fade-up animation-delay-200">
          No Shortcuts. Just Real Food.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 animate-fade-up animation-delay-300">
          <Button
            href="#app-download"
            variant="primary"
            className="text-base py-5 px-12"
          >
            Download the App
          </Button>
          <Button
            href="https://order.chick-in-waffle.com"
            external
            variant="secondary"
            className="text-base py-5 px-12"
          >
            Order Online
          </Button>
        </div>

        <p className="mt-8 text-xs text-white/40 font-sans animate-fade-up animation-delay-400">
          Available on iOS &amp; Android · Earn rewards on every order
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-white/30 font-display uppercase tracking-widest">Scroll</span>
        <div className="w-px h-8 bg-chwf-yellow/40" />
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Add animations to globals.css**

Append to `app/globals.css`:

```css
@keyframes fade-up {
  from {
    opacity: 0;
    transform: translateY(32px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-up {
  animation: fade-up 0.5s ease-out both;
}

.animation-delay-100 { animation-delay: 100ms; }
.animation-delay-200 { animation-delay: 200ms; }
.animation-delay-300 { animation-delay: 300ms; }
.animation-delay-400 { animation-delay: 400ms; }
```

- [ ] **Step 3: Add placeholder hero image**

Add a dark placeholder image at `public/hero-bg.jpg`. Any dark food photo works during development. Real photo provided by client before launch.

- [ ] **Step 4: Type check**

```bash
npx tsc --noEmit
```

Expected: no errors

- [ ] **Step 5: Commit**

```bash
git add components/home/HeroSection.tsx app/globals.css public/hero-bg.jpg
git commit -m "feat: add home hero section with animated headline"
```

---

## Task 6: Home Stats + Menu Highlight

**Files:**
- Create: `components/home/StatsBar.tsx`
- Create: `components/home/MenuHighlight.tsx`

**Interfaces:**
- Consumes: `menuCategories` from `data/menu.ts`; `Button` from `components/ui/Button.tsx`
- Produces: `StatsBar`, `MenuHighlight` — no required props

- [ ] **Step 1: Create StatsBar**

Create `components/home/StatsBar.tsx`:

```tsx
const stats = [
  { value: '500K+', label: 'Happy Customers' },
  { value: '1M+', label: 'Waffles Served' },
  { value: '6', label: 'KC Locations' },
]

export default function StatsBar() {
  return (
    <section className="bg-chwf-yellow py-12">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-3 divide-x divide-chwf-black/20">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center px-6">
              <p className="font-display text-chwf-black text-[clamp(2.5rem,6vw,5rem)] uppercase leading-none">
                {stat.value}
              </p>
              <p className="font-condensed text-chwf-black/70 text-sm uppercase tracking-widest mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

> **Note:** Replace `500K+` and `1M+` with real stats provided by client.

- [ ] **Step 2: Create MenuHighlight**

Create `components/home/MenuHighlight.tsx`:

```tsx
import Image from 'next/image'
import Link from 'next/link'
import { menuCategories } from '@/data/menu'

export default function MenuHighlight() {
  const featured = menuCategories.slice(0, 4)

  return (
    <section className="bg-chwf-cream py-24">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <p className="font-display text-xs text-chwf-red uppercase tracking-[6px] mb-3">
              The Menu
            </p>
            <h2 className="font-display text-chwf-black uppercase text-[clamp(2.5rem,5vw,5rem)] leading-none">
              Pick Your<br />Weapon
            </h2>
          </div>
          <Link
            href="/menu"
            className="font-display text-xs uppercase tracking-widest text-chwf-black border-b-2 border-chwf-red pb-1 hover:text-chwf-red transition-colors mt-6 md:mt-0"
          >
            Full Menu →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1">
          {featured.map((cat) => (
            <Link
              key={cat.id}
              href={`/menu/${cat.slug}`}
              className="group relative aspect-[4/3] overflow-hidden block"
            >
              {/* Fallback color while image loads */}
              <div className="absolute inset-0 bg-chwf-black" />
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              {/* Default label */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-chwf-black/80 to-transparent">
                <p className="font-display text-chwf-white uppercase text-2xl leading-none">
                  {cat.name}
                </p>
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-chwf-yellow/90 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-6">
                <p className="font-display text-chwf-black uppercase text-2xl leading-none text-center mb-2">
                  {cat.name}
                </p>
                <p className="font-sans text-chwf-black/70 text-sm text-center">
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Type check**

```bash
npx tsc --noEmit
```

Expected: no errors

- [ ] **Step 4: Commit**

```bash
git add components/home/StatsBar.tsx components/home/MenuHighlight.tsx
git commit -m "feat: add home StatsBar and MenuHighlight sections"
```

---

## Task 7: App Download + Story Tease Sections

**Files:**
- Create: `components/home/AppDownload.tsx`
- Create: `components/home/StoryTease.tsx`

**Interfaces:**
- Consumes: `Button` from `components/ui/Button.tsx`
- Produces: `AppDownload` (id="app-download"), `StoryTease` — no required props

- [ ] **Step 1: Create AppDownload**

Create `components/home/AppDownload.tsx`:

```tsx
import Button from '@/components/ui/Button'

const benefits = [
  'Earn points on every order',
  'Exclusive app-only deals',
  'Skip the line — order ahead',
  'Track your rewards balance',
]

export default function AppDownload() {
  return (
    <section id="app-download" className="bg-chwf-black grain py-24 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Copy */}
          <div>
            <p className="font-display text-xs text-chwf-yellow uppercase tracking-[6px] mb-4">
              The App
            </p>
            <h2 className="font-display text-chwf-white uppercase text-[clamp(2.5rem,5vw,5rem)] leading-none mb-6">
              Built<br />
              <span className="text-chwf-yellow">Different</span>
            </h2>
            <p className="font-sans text-white/70 text-lg leading-relaxed mb-8 max-w-sm">
              Download the Chick-in Waffle app and turn every order into rewards. Kansas City&apos;s most addictive loyalty program.
            </p>

            <ul className="flex flex-col gap-3 mb-10">
              {benefits.map((b) => (
                <li key={b} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-chwf-yellow flex-shrink-0" />
                  <span className="font-sans text-white/80 text-sm">{b}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                href={process.env.NEXT_PUBLIC_APP_STORE_URL ?? '#'}
                external
                variant="primary"
                className="text-sm py-4 px-8"
              >
                Download on iOS
              </Button>
              <Button
                href={process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL ?? '#'}
                external
                variant="secondary"
                className="text-sm py-4 px-8"
              >
                Get on Android
              </Button>
            </div>
          </div>

          {/* Phone mockup */}
          <div className="relative flex justify-center">
            <div className="relative w-64 h-[500px] rounded-[2.5rem] border-4 border-white/20 bg-chwf-black/60 overflow-hidden shadow-2xl shadow-chwf-yellow/10">
              {/* App screenshot goes inside — replace with real screenshot */}
              <div className="absolute inset-0 bg-gradient-to-br from-chwf-yellow/20 to-chwf-red/20 flex items-center justify-center">
                <p className="font-display text-chwf-white/30 text-xs uppercase tracking-widest text-center px-4">
                  App Screenshot<br />Coming Soon
                </p>
              </div>
            </div>
            {/* Glow effect */}
            <div className="absolute inset-0 bg-chwf-yellow/5 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Create StoryTease**

Create `components/home/StoryTease.tsx`:

```tsx
import Link from 'next/link'
import Image from 'next/image'

export default function StoryTease() {
  return (
    <section className="bg-chwf-red py-24">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-display text-xs text-chwf-white/60 uppercase tracking-[6px] mb-4">
              Our Story
            </p>
            <h2 className="font-display text-chwf-white uppercase text-[clamp(2.5rem,5vw,5rem)] leading-none mb-6">
              Started Small.<br />Built Different.
            </h2>
            <p className="font-sans text-white/80 text-lg leading-relaxed mb-8 max-w-sm">
              Dennis and Sara started with a craving and a home kitchen. What they built became Kansas City&apos;s most addictive fast food story.
            </p>
            <Link
              href="/our-story"
              className="font-display text-xs uppercase tracking-widest text-chwf-white border-b-2 border-chwf-white/40 pb-1 hover:border-chwf-white transition-colors"
            >
              Read Our Story →
            </Link>
          </div>

          {/* Founders photo */}
          <div className="relative aspect-[4/3] overflow-hidden">
            <div className="absolute inset-0 bg-chwf-black/30" />
            <Image
              src="/founders.jpg"
              alt="Dennis and Sara, founders of Chick-in Waffle"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
```

> **Note to client:** Add real photo at `public/founders.jpg`.

- [ ] **Step 3: Add placeholder images**

Add placeholder dark images at `public/founders.jpg`. Any placeholder image works; replace before launch.

- [ ] **Step 4: Type check**

```bash
npx tsc --noEmit
```

Expected: no errors

- [ ] **Step 5: Commit**

```bash
git add components/home/AppDownload.tsx components/home/StoryTease.tsx public/founders.jpg
git commit -m "feat: add AppDownload and StoryTease home sections"
```

---

## Task 8: Locations Strip + Social Feed + Assemble Home Page

**Files:**
- Create: `components/home/LocationsStrip.tsx`
- Create: `components/home/SocialFeed.tsx`
- Replace: `app/page.tsx`

**Interfaces:**
- Consumes: All home section components; `locations` from `data/locations.ts`
- Produces: Full home page at route `/`

- [ ] **Step 1: Create LocationsStrip**

Create `components/home/LocationsStrip.tsx`:

```tsx
import Link from 'next/link'
import { locations } from '@/data/locations'
import Button from '@/components/ui/Button'

export default function LocationsStrip() {
  return (
    <section className="bg-chwf-yellow py-24">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <p className="font-display text-xs text-chwf-black/50 uppercase tracking-[6px] mb-3">
              Find Us
            </p>
            <h2 className="font-display text-chwf-black uppercase text-[clamp(2.5rem,5vw,5rem)] leading-none">
              6 Spots.<br />0 Excuses.
            </h2>
          </div>
          <Button href="/locations" variant="danger" className="mt-6 md:mt-0 text-sm">
            All Locations
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {locations.map((loc) => (
            <div key={loc.id} className="bg-chwf-black/10 p-6">
              <p className="font-display text-chwf-black uppercase text-xl mb-1">{loc.name}</p>
              <p className="font-sans text-chwf-black/70 text-sm mb-3">
                {loc.address}, {loc.city}
              </p>
              <a
                href={loc.orderingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-xs uppercase tracking-widest text-chwf-red hover:text-chwf-black transition-colors"
              >
                Order Here →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Create SocialFeed**

Create `components/home/SocialFeed.tsx`:

```tsx
export default function SocialFeed() {
  return (
    <section className="bg-chwf-black grain py-24">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 text-center">
        <p className="font-display text-xs text-chwf-yellow uppercase tracking-[6px] mb-3">
          Follow the Madness
        </p>
        <h2 className="font-display text-chwf-white uppercase text-[clamp(2rem,4vw,4rem)] leading-none mb-4">
          @chick_in_waffle_co
        </h2>
        <p className="font-sans text-white/50 text-sm mb-12">
          TikTok · Instagram · Facebook
        </p>

        {/* Social grid placeholder — replace with real embed or API grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-1 mb-12">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="aspect-square bg-white/5 flex items-center justify-center text-white/10 font-display text-xs uppercase tracking-widest"
            >
              Photo {i + 1}
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-6">
          {[
            { href: 'https://instagram.com/chick_in_waffle_co', label: 'Instagram' },
            { href: 'https://tiktok.com/@chickinwaffleco', label: 'TikTok' },
            { href: 'https://facebook.com/chickinwaffle', label: 'Facebook' },
          ].map((s) => (
            <a
              key={s.href}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-xs uppercase tracking-widest text-white/40 border border-white/20 px-6 py-3 hover:border-chwf-yellow hover:text-chwf-yellow transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Assemble home page**

Replace `app/page.tsx`:

```tsx
import HeroSection from '@/components/home/HeroSection'
import StatsBar from '@/components/home/StatsBar'
import MenuHighlight from '@/components/home/MenuHighlight'
import AppDownload from '@/components/home/AppDownload'
import StoryTease from '@/components/home/StoryTease'
import LocationsStrip from '@/components/home/LocationsStrip'
import SocialFeed from '@/components/home/SocialFeed'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <MenuHighlight />
      <AppDownload />
      <StoryTease />
      <LocationsStrip />
      <SocialFeed />
    </>
  )
}
```

- [ ] **Step 4: Type check + run dev**

```bash
npx tsc --noEmit
bun dev
```

Open `http://localhost:3000`. Scroll through all 8 sections. Verify colors, typography, and section order match spec.

- [ ] **Step 5: Commit**

```bash
git add components/home/LocationsStrip.tsx components/home/SocialFeed.tsx app/page.tsx
git commit -m "feat: assemble complete home page with all 8 sections"
```

---

## Task 9: Menu Pages

**Files:**
- Create: `app/menu/page.tsx`
- Create: `app/menu/[category]/page.tsx`
- Create: `components/menu/CategoryCard.tsx`
- Create: `components/menu/MenuCard.tsx`

**Interfaces:**
- Consumes: `menuCategories`, `MenuCategory`, `MenuItem` from `data/menu.ts`

- [ ] **Step 1: Create CategoryCard**

Create `components/menu/CategoryCard.tsx`:

```tsx
import Image from 'next/image'
import Link from 'next/link'
import type { MenuCategory } from '@/data/menu'

export default function CategoryCard({ category }: { category: MenuCategory }) {
  return (
    <Link href={`/menu/${category.slug}`} className="group block relative aspect-[3/2] overflow-hidden">
      <div className="absolute inset-0 bg-chwf-black" />
      <Image
        src={category.image}
        alt={category.name}
        fill
        className="object-cover transition-transform duration-300 group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-chwf-black/90 to-transparent" />
      <div className="absolute bottom-0 left-0 p-8">
        <p className="font-display text-chwf-white uppercase text-3xl leading-none mb-1">
          {category.name}
        </p>
        <p className="font-sans text-white/60 text-sm">{category.description}</p>
      </div>
      <div className="absolute inset-0 bg-chwf-yellow/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
    </Link>
  )
}
```

- [ ] **Step 2: Create MenuCard**

Create `components/menu/MenuCard.tsx`:

```tsx
import Image from 'next/image'
import type { MenuItem } from '@/data/menu'

export default function MenuCard({ item }: { item: MenuItem }) {
  return (
    <div className="group bg-white/5 hover:bg-white/8 transition-colors">
      <div className="relative aspect-[4/3] overflow-hidden">
        <div className="absolute inset-0 bg-chwf-black/50" />
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-200 group-hover:scale-[1.02]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start gap-4 mb-2">
          <p className="font-display text-chwf-white uppercase text-xl leading-none">{item.name}</p>
          {item.price && (
            <p className="font-display text-chwf-yellow text-base flex-shrink-0">{item.price}</p>
          )}
        </div>
        <p className="font-sans text-white/60 text-sm leading-relaxed">{item.description}</p>
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Create Menu index page**

Create `app/menu/page.tsx`:

```tsx
import type { Metadata } from 'next'
import { menuCategories } from '@/data/menu'
import CategoryCard from '@/components/menu/CategoryCard'

export const metadata: Metadata = {
  title: 'Menu',
  description: 'Hand-breaded tenders, loaded waffles, and 8 signature sauces. No shortcuts.',
}

export default function MenuPage() {
  return (
    <div className="bg-chwf-black min-h-screen">
      {/* Header */}
      <div className="grain bg-chwf-black pt-24 pb-16 px-6 lg:px-20 max-w-[1440px] mx-auto">
        <p className="font-display text-xs text-chwf-yellow uppercase tracking-[6px] mb-4">
          The Menu
        </p>
        <h1 className="font-display text-chwf-white uppercase text-[clamp(3rem,8vw,7rem)] leading-none">
          Real Food.<br />No Shortcuts.
        </h1>
      </div>

      {/* Categories grid */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
          {menuCategories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 4: Create Menu category page**

Create `app/menu/[category]/page.tsx`:

```tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { menuCategories } from '@/data/menu'
import MenuCard from '@/components/menu/MenuCard'
import Button from '@/components/ui/Button'

export async function generateStaticParams() {
  return menuCategories.map((cat) => ({ category: cat.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>
}): Promise<Metadata> {
  const { category: slug } = await params
  const cat = menuCategories.find((c) => c.slug === slug)
  if (!cat) return {}
  return {
    title: cat.name,
    description: cat.description,
  }
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const { category: slug } = await params
  const cat = menuCategories.find((c) => c.slug === slug)
  if (!cat) notFound()

  return (
    <div className="bg-chwf-black min-h-screen">
      {/* Header */}
      <div className="grain bg-chwf-black pt-24 pb-16 px-6 lg:px-20 max-w-[1440px] mx-auto">
        <Button href="/menu" variant="ghost" className="text-white/40 text-xs mb-8 px-0">
          ← Back to Menu
        </Button>
        <p className="font-display text-xs text-chwf-yellow uppercase tracking-[6px] mb-4">
          {cat.name}
        </p>
        <h1 className="font-display text-chwf-white uppercase text-[clamp(3rem,8vw,7rem)] leading-none mb-4">
          {cat.name}
        </h1>
        <p className="font-sans text-white/60 text-lg">{cat.description}</p>
      </div>

      {/* Items */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1">
          {cat.items.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        {/* Order CTA */}
        <div className="mt-16 text-center">
          <Button
            href="https://order.chick-in-waffle.com"
            external
            variant="primary"
            className="text-base py-5 px-16"
          >
            Order Now
          </Button>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 5: Type check + verify routes**

```bash
npx tsc --noEmit
bun dev
```

Visit `http://localhost:3000/menu` and `http://localhost:3000/menu/loaded-fries`. Verify pages render with correct data.

- [ ] **Step 6: Commit**

```bash
git add app/menu/ components/menu/
git commit -m "feat: add Menu index and category pages"
```

---

## Task 10: Locations Page

**Files:**
- Create: `app/locations/page.tsx`
- Create: `components/locations/LocationCard.tsx`

**Interfaces:**
- Consumes: `locations`, `Location` from `data/locations.ts`

- [ ] **Step 1: Create LocationCard**

Create `components/locations/LocationCard.tsx`:

```tsx
import type { Location } from '@/data/locations'

export default function LocationCard({ location }: { location: Location }) {
  return (
    <div className="border border-white/10 p-8 hover:border-chwf-yellow/40 transition-colors">
      <p className="font-display text-chwf-yellow uppercase text-2xl mb-1">{location.name}</p>
      <p className="font-sans text-white/70 text-sm mb-1">
        {location.address}, {location.city}, {location.state} {location.zip}
      </p>
      <p className="font-sans text-white/50 text-sm mb-6">
        <a href={`tel:${location.phone}`} className="hover:text-chwf-yellow transition-colors">
          {location.phone}
        </a>
      </p>

      <div className="mb-6">
        {location.hours.map((h) => (
          <div key={h.days} className="flex justify-between gap-4 text-xs font-sans text-white/50 mb-1">
            <span>{h.days}</span>
            <span>{h.time}</span>
          </div>
        ))}
      </div>

      <a
        href={location.orderingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="font-display text-xs uppercase tracking-widest text-chwf-black bg-chwf-yellow px-6 py-3 hover:bg-yellow-300 transition-colors inline-block"
      >
        Order Here
      </a>
    </div>
  )
}
```

- [ ] **Step 2: Create Locations page**

Create `app/locations/page.tsx`:

```tsx
import type { Metadata } from 'next'
import { locations } from '@/data/locations'
import LocationCard from '@/components/locations/LocationCard'

export const metadata: Metadata = {
  title: 'Locations',
  description: '6 Chick-in Waffle locations across the Kansas City metro area.',
}

export default function LocationsPage() {
  return (
    <div className="bg-chwf-black min-h-screen">
      {/* Header */}
      <div className="grain bg-chwf-black pt-24 pb-16 px-6 lg:px-20 max-w-[1440px] mx-auto">
        <p className="font-display text-xs text-chwf-yellow uppercase tracking-[6px] mb-4">
          Find Us
        </p>
        <h1 className="font-display text-chwf-white uppercase text-[clamp(3rem,8vw,7rem)] leading-none">
          6 Spots.<br />0 Excuses.
        </h1>
      </div>

      {/* Map embed */}
      <div className="w-full h-80 bg-white/5 mb-1">
        <iframe
          src="https://maps.google.com/maps?q=chick+in+waffle+kansas+city&output=embed"
          width="100%"
          height="100%"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Chick-in Waffle locations map"
          className="border-0"
        />
      </div>

      {/* Location cards */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {locations.map((loc) => (
            <LocationCard key={loc.id} location={loc} />
          ))}
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Type check + verify**

```bash
npx tsc --noEmit
bun dev
```

Visit `http://localhost:3000/locations`. All 6 cards render.

- [ ] **Step 4: Commit**

```bash
git add app/locations/ components/locations/
git commit -m "feat: add Locations page with map and location cards"
```

---

## Task 11: Our Story + News Pages

**Files:**
- Create: `app/our-story/page.tsx`
- Create: `app/news/page.tsx`
- Create: `app/news/[slug]/page.tsx`
- Create: `components/news/ArticleCard.tsx`

**Interfaces:**
- Consumes: `getAllArticles`, `getArticle`, `ArticleMeta` from `lib/mdx.ts`

- [ ] **Step 1: Create Our Story page**

Create `app/our-story/page.tsx`:

```tsx
import type { Metadata } from 'next'
import Image from 'next/image'
import Button from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Our Story',
  description: 'Dennis and Sara started with a craving. What they built became Kansas City\'s most addictive chicken & waffle spot.',
}

const values = [
  { title: 'Integrity', description: 'We do what we say. Every time.' },
  { title: 'Inclusivity', description: 'A seat at the table for everyone.' },
  { title: 'Teamwork', description: 'Built together. Won together.' },
  { title: 'No Shortcuts', description: 'Every tender hand-breaded. Every day.' },
]

export default function OurStoryPage() {
  return (
    <div className="bg-chwf-black min-h-screen">
      {/* Hero */}
      <div className="grain bg-chwf-black pt-24 pb-16 px-6 lg:px-20 max-w-[1440px] mx-auto">
        <p className="font-display text-xs text-chwf-yellow uppercase tracking-[6px] mb-4">
          Our Story
        </p>
        <h1 className="font-display text-chwf-white uppercase text-[clamp(3rem,8vw,7rem)] leading-none">
          Started Small.<br />
          <span className="text-chwf-yellow">Built Different.</span>
        </h1>
      </div>

      {/* Founders section */}
      <div className="bg-chwf-cream py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/founders.jpg"
                alt="Dennis and Sara, founders of Chick-in Waffle"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <h2 className="font-display text-chwf-black uppercase text-4xl leading-none mb-6">
                A Craving That<br />Changed Everything
              </h2>
              <p className="font-sans text-chwf-black/70 text-lg leading-relaxed mb-4">
                In 2019, Dennis and Sara had a vision: comfort food with no compromises. Starting from their home kitchen in Kansas City, they hand-breaded every tender and poured every sauce themselves.
              </p>
              <p className="font-sans text-chwf-black/70 text-lg leading-relaxed mb-4">
                What started as a craving during Sara&apos;s pregnancy became a mission to spread joy through real food. No shortcuts in the kitchen. No shortcuts with the community.
              </p>
              <p className="font-sans text-chwf-black/70 text-lg leading-relaxed">
                Today, 6 locations and hundreds of thousands of happy customers later, the mission hasn&apos;t changed: make every day a better day by putting a smile on a face.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mission */}
      <div className="bg-chwf-red py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 text-center">
          <p className="font-display text-chwf-white/60 text-xs uppercase tracking-[6px] mb-6">
            Our Mission
          </p>
          <p className="font-display text-chwf-white uppercase text-[clamp(2rem,5vw,4rem)] leading-tight max-w-3xl mx-auto">
            Make every day a better day by putting a smile on a face.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="bg-chwf-black grain py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <h2 className="font-display text-chwf-white uppercase text-[clamp(2rem,4vw,4rem)] leading-none mb-16 text-center">
            How We Operate
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1">
            {values.map((v) => (
              <div key={v.title} className="bg-white/5 p-8">
                <p className="font-display text-chwf-yellow uppercase text-2xl mb-3">{v.title}</p>
                <p className="font-sans text-white/60 text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-chwf-yellow py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 text-center">
          <h2 className="font-display text-chwf-black uppercase text-[clamp(2rem,4vw,3rem)] leading-none mb-8">
            Crave It. Love It. Repeat.
          </h2>
          <div className="flex justify-center gap-4 flex-wrap">
            <Button href="#app-download" variant="danger">Download the App</Button>
            <Button href="/menu" variant="danger">See the Menu</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Create ArticleCard**

Create `components/news/ArticleCard.tsx`:

```tsx
import Image from 'next/image'
import Link from 'next/link'
import type { ArticleMeta } from '@/lib/mdx'

export default function ArticleCard({ article }: { article: ArticleMeta }) {
  return (
    <Link href={`/news/${article.slug}`} className="group block">
      <div className="relative aspect-[16/9] overflow-hidden mb-4">
        <div className="absolute inset-0 bg-chwf-black/50" />
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <p className="font-display text-xs text-chwf-yellow uppercase tracking-widest mb-2">
        {new Date(article.date).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}
      </p>
      <h3 className="font-display text-chwf-white uppercase text-2xl leading-tight mb-2 group-hover:text-chwf-yellow transition-colors">
        {article.title}
      </h3>
      <p className="font-sans text-white/60 text-sm leading-relaxed">{article.excerpt}</p>
    </Link>
  )
}
```

- [ ] **Step 3: Create News index page**

Create `app/news/page.tsx`:

```tsx
import type { Metadata } from 'next'
import { getAllArticles } from '@/lib/mdx'
import ArticleCard from '@/components/news/ArticleCard'

export const metadata: Metadata = {
  title: 'News',
  description: 'Latest news and updates from Chick-in Waffle.',
}

export default async function NewsPage() {
  const articles = await getAllArticles()

  return (
    <div className="bg-chwf-black min-h-screen">
      <div className="grain bg-chwf-black pt-24 pb-16 px-6 lg:px-20 max-w-[1440px] mx-auto">
        <p className="font-display text-xs text-chwf-yellow uppercase tracking-[6px] mb-4">
          News
        </p>
        <h1 className="font-display text-chwf-white uppercase text-[clamp(3rem,8vw,7rem)] leading-none">
          What&apos;s<br />Cooking
        </h1>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 pb-24">
        {articles.length === 0 ? (
          <p className="font-sans text-white/40 text-lg">No articles yet. Check back soon.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
```

- [ ] **Step 4: Create News article page**

Create `app/news/[slug]/page.tsx`:

```tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { getAllArticles, getArticle } from '@/lib/mdx'
import Button from '@/components/ui/Button'

export async function generateStaticParams() {
  const articles = await getAllArticles()
  return articles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  try {
    const { meta } = await getArticle(slug)
    return { title: meta.title, description: meta.excerpt }
  } catch {
    return {}
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const articleData = await getArticle(slug).catch(() => null)
  if (!articleData) notFound()
  const { meta, content } = articleData

  return (
    <div className="bg-chwf-black min-h-screen">
      {/* Header */}
      <div className="grain bg-chwf-black pt-24 pb-16 px-6 lg:px-20 max-w-[1440px] mx-auto">
        <Button href="/news" variant="ghost" className="text-white/40 text-xs mb-8 px-0">
          ← Back to News
        </Button>
        <p className="font-display text-xs text-chwf-yellow uppercase tracking-[6px] mb-4">
          {new Date(meta.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
        <h1 className="font-display text-chwf-white uppercase text-[clamp(2rem,6vw,5rem)] leading-tight max-w-4xl">
          {meta.title}
        </h1>
      </div>

      {/* Article body */}
      <div className="max-w-3xl mx-auto px-6 lg:px-20 pb-24 prose prose-invert prose-lg">
        <MDXRemote source={content} />
      </div>
    </div>
  )
}
```

- [ ] **Step 5: Type check + verify**

```bash
npx tsc --noEmit
bun dev
```

Visit `/our-story`, `/news`, `/news/welcome-to-the-new-site`. All pages render.

- [ ] **Step 6: Commit**

```bash
git add app/our-story/ app/news/ components/news/
git commit -m "feat: add Our Story page and News blog with MDX support"
```

---

## Task 12: Careers + Catering + Contact Pages

**Files:**
- Create: `app/careers/page.tsx`
- Create: `app/catering/page.tsx`
- Create: `app/contact/page.tsx`
- Create: `app/actions/contact.ts`
- Create: `app/actions/catering.ts`
- Create: `components/forms/ContactForm.tsx`
- Create: `components/forms/CateringForm.tsx`

**Interfaces:**
- Produces:
  ```typescript
  // app/actions/contact.ts
  export async function submitContact(formData: FormData): Promise<{ success: boolean; error?: string }>

  // app/actions/catering.ts
  export async function submitCatering(formData: FormData): Promise<{ success: boolean; error?: string }>
  ```

- [ ] **Step 1: Create contact Server Action**

Create `app/actions/contact.ts`:

```typescript
'use server'

export async function submitContact(
  formData: FormData
): Promise<{ success: boolean; error?: string }> {
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const message = formData.get('message') as string

  if (!name || !email || !message) {
    return { success: false, error: 'All fields are required.' }
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return { success: false, error: 'Invalid email address.' }
  }

  // TODO: Replace console.log with Resend API call when RESEND_API_KEY is set
  // import { Resend } from 'resend'
  // const resend = new Resend(process.env.RESEND_API_KEY)
  // await resend.emails.send({ from: 'noreply@chick-in-waffle.com', to: 'info@chick-in-waffle.com', subject: `Contact: ${name}`, text: message })
  console.log('Contact form submission:', { name, email, message })

  return { success: true }
}
```

- [ ] **Step 2: Create catering Server Action**

Create `app/actions/catering.ts`:

```typescript
'use server'

export async function submitCatering(
  formData: FormData
): Promise<{ success: boolean; error?: string }> {
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const phone = formData.get('phone') as string
  const eventDate = formData.get('eventDate') as string
  const guestCount = formData.get('guestCount') as string
  const details = formData.get('details') as string

  if (!name || !email || !phone || !eventDate || !guestCount) {
    return { success: false, error: 'Please fill in all required fields.' }
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return { success: false, error: 'Invalid email address.' }
  }

  // TODO: Replace with Resend API call when RESEND_API_KEY is set
  console.log('Catering inquiry:', { name, email, phone, eventDate, guestCount, details })

  return { success: true }
}
```

- [ ] **Step 3: Create ContactForm client component**

Create `components/forms/ContactForm.tsx`:

```tsx
'use client'

import { useState } from 'react'
import { submitContact } from '@/app/actions/contact'
import Button from '@/components/ui/Button'

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')
    const formData = new FormData(e.currentTarget)
    const result = await submitContact(formData)
    if (result.success) {
      setStatus('success')
    } else {
      setStatus('error')
      setErrorMsg(result.error ?? 'Something went wrong.')
    }
  }

  if (status === 'success') {
    return (
      <div className="bg-chwf-yellow/10 border border-chwf-yellow p-8">
        <p className="font-display text-chwf-yellow uppercase text-2xl mb-2">Message Sent!</p>
        <p className="font-sans text-white/70 text-sm">We&apos;ll get back to you shortly.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {status === 'error' && (
        <p className="font-sans text-chwf-red text-sm bg-chwf-red/10 border border-chwf-red p-4">
          {errorMsg}
        </p>
      )}

      <div>
        <label className="font-display text-xs uppercase tracking-widest text-white/50 block mb-2">
          Name *
        </label>
        <input
          name="name"
          required
          className="w-full bg-white/5 border border-white/10 text-chwf-white font-sans text-sm px-4 py-3 focus:outline-none focus:border-chwf-yellow transition-colors"
        />
      </div>

      <div>
        <label className="font-display text-xs uppercase tracking-widest text-white/50 block mb-2">
          Email *
        </label>
        <input
          name="email"
          type="email"
          required
          className="w-full bg-white/5 border border-white/10 text-chwf-white font-sans text-sm px-4 py-3 focus:outline-none focus:border-chwf-yellow transition-colors"
        />
      </div>

      <div>
        <label className="font-display text-xs uppercase tracking-widest text-white/50 block mb-2">
          Message *
        </label>
        <textarea
          name="message"
          required
          rows={6}
          className="w-full bg-white/5 border border-white/10 text-chwf-white font-sans text-sm px-4 py-3 focus:outline-none focus:border-chwf-yellow transition-colors resize-none"
        />
      </div>

      <Button type="submit" variant="primary" className={status === 'loading' ? 'opacity-60 cursor-not-allowed' : ''}>
        {status === 'loading' ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  )
}
```

- [ ] **Step 4: Create CateringForm client component**

Create `components/forms/CateringForm.tsx`:

```tsx
'use client'

import { useState } from 'react'
import { submitCatering } from '@/app/actions/catering'
import Button from '@/components/ui/Button'

export default function CateringForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')
    const formData = new FormData(e.currentTarget)
    const result = await submitCatering(formData)
    if (result.success) {
      setStatus('success')
    } else {
      setStatus('error')
      setErrorMsg(result.error ?? 'Something went wrong.')
    }
  }

  if (status === 'success') {
    return (
      <div className="bg-chwf-yellow/10 border border-chwf-yellow p-8">
        <p className="font-display text-chwf-yellow uppercase text-2xl mb-2">Request Received!</p>
        <p className="font-sans text-white/70 text-sm">Our catering team will reach out within 24 hours.</p>
      </div>
    )
  }

  const inputClass =
    'w-full bg-white/5 border border-white/10 text-chwf-white font-sans text-sm px-4 py-3 focus:outline-none focus:border-chwf-yellow transition-colors'
  const labelClass = 'font-display text-xs uppercase tracking-widest text-white/50 block mb-2'

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {status === 'error' && (
        <p className="font-sans text-chwf-red text-sm bg-chwf-red/10 border border-chwf-red p-4">
          {errorMsg}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className={labelClass}>Name *</label>
          <input name="name" required className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Phone *</label>
          <input name="phone" type="tel" required className={inputClass} />
        </div>
      </div>

      <div>
        <label className={labelClass}>Email *</label>
        <input name="email" type="email" required className={inputClass} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className={labelClass}>Event Date *</label>
          <input name="eventDate" type="date" required className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Guest Count *</label>
          <input name="guestCount" type="number" min="10" required className={inputClass} />
        </div>
      </div>

      <div>
        <label className={labelClass}>Event Details</label>
        <textarea name="details" rows={5} className={`${inputClass} resize-none`} />
      </div>

      <Button type="submit" variant="primary" className={status === 'loading' ? 'opacity-60 cursor-not-allowed' : ''}>
        {status === 'loading' ? 'Submitting...' : 'Request Catering'}
      </Button>
    </form>
  )
}
```

- [ ] **Step 5: Create Contact page**

Create `app/contact/page.tsx`:

```tsx
import type { Metadata } from 'next'
import ContactForm from '@/components/forms/ContactForm'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with the Chick-in Waffle team.',
}

export default function ContactPage() {
  return (
    <div className="bg-chwf-black min-h-screen">
      <div className="grain bg-chwf-black pt-24 pb-16 px-6 lg:px-20 max-w-[1440px] mx-auto">
        <p className="font-display text-xs text-chwf-yellow uppercase tracking-[6px] mb-4">
          Contact
        </p>
        <h1 className="font-display text-chwf-white uppercase text-[clamp(3rem,8vw,7rem)] leading-none mb-16">
          Talk<br />to Us
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <ContactForm />
          </div>
          <div>
            <p className="font-display text-xs text-white/40 uppercase tracking-widest mb-4">
              Or reach us directly
            </p>
            <p className="font-sans text-white/70 text-sm mb-2">
              General:{' '}
              <a href="mailto:info@chick-in-waffle.com" className="text-chwf-yellow hover:underline">
                info@chick-in-waffle.com
              </a>
            </p>
            <p className="font-sans text-white/70 text-sm mb-8">
              Catering:{' '}
              <a href="mailto:catering@chick-in-waffle.com" className="text-chwf-yellow hover:underline">
                catering@chick-in-waffle.com
              </a>
            </p>
            <p className="font-display text-xs text-white/40 uppercase tracking-widest mb-4">
              Social
            </p>
            <div className="flex gap-4">
              {[
                { href: 'https://instagram.com/chick_in_waffle_co', label: 'Instagram' },
                { href: 'https://tiktok.com/@chickinwaffleco', label: 'TikTok' },
                { href: 'https://facebook.com/chickinwaffle', label: 'Facebook' },
              ].map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-xs uppercase tracking-widest text-white/40 border border-white/20 px-4 py-2 hover:border-chwf-yellow hover:text-chwf-yellow transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 6: Create Catering page**

Create `app/catering/page.tsx`:

```tsx
import type { Metadata } from 'next'
import CateringForm from '@/components/forms/CateringForm'

export const metadata: Metadata = {
  title: 'Catering',
  description: 'Bring Chick-in Waffle to your next event. Corporate, private, and social catering available.',
}

const features = [
  { title: 'Minimum 10 Guests', description: 'We cater events of all sizes, starting at 10 guests.' },
  { title: 'Full Setup', description: 'We handle delivery, setup, and serving equipment.' },
  { title: 'Custom Menu', description: 'Work with our team to build the perfect spread for your crowd.' },
  { title: 'Kansas City Area', description: 'Available across the KC metro for your event.' },
]

export default function CateringPage() {
  return (
    <div className="bg-chwf-black min-h-screen">
      {/* Header */}
      <div className="grain bg-chwf-black pt-24 pb-16 px-6 lg:px-20 max-w-[1440px] mx-auto">
        <p className="font-display text-xs text-chwf-yellow uppercase tracking-[6px] mb-4">
          Catering
        </p>
        <h1 className="font-display text-chwf-white uppercase text-[clamp(3rem,8vw,7rem)] leading-none">
          Bring the<br />
          <span className="text-chwf-yellow">Madness</span><br />
          to Your Event
        </h1>
      </div>

      {/* Features */}
      <div className="bg-chwf-cream py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1">
            {features.map((f) => (
              <div key={f.title} className="bg-chwf-black/5 p-8">
                <p className="font-display text-chwf-black uppercase text-xl mb-2">{f.title}</p>
                <p className="font-sans text-chwf-black/60 text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="bg-chwf-black py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-20">
          <h2 className="font-display text-chwf-white uppercase text-[clamp(2rem,4vw,3.5rem)] leading-none mb-12">
            Request a Quote
          </h2>
          <CateringForm />
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 7: Create Careers page**

Create `app/careers/page.tsx`:

```tsx
import type { Metadata } from 'next'
import Button from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Join the Chick-in Waffle team. We\'re hiring across all 6 Kansas City locations.',
}

const roles = [
  {
    title: 'Team Member',
    location: 'All Locations',
    type: 'Full-time / Part-time',
    description: 'Front-of-house and kitchen positions available. No experience required — we train with the same zero-shortcuts philosophy.',
  },
  {
    title: 'Shift Lead',
    location: 'All Locations',
    type: 'Full-time',
    description: 'Lead a team of 4–8, manage opening/closing, and keep the energy at max. 1+ year in food service required.',
  },
  {
    title: 'General Manager',
    location: 'Select Locations',
    type: 'Full-time',
    description: 'Run your location like your own business. P&L ownership, team development, and community leadership.',
  },
]

export default function CareersPage() {
  return (
    <div className="bg-chwf-black min-h-screen">
      {/* Header */}
      <div className="grain bg-chwf-black pt-24 pb-16 px-6 lg:px-20 max-w-[1440px] mx-auto">
        <p className="font-display text-xs text-chwf-yellow uppercase tracking-[6px] mb-4">
          Careers
        </p>
        <h1 className="font-display text-chwf-white uppercase text-[clamp(3rem,8vw,7rem)] leading-none">
          Join the<br />
          <span className="text-chwf-yellow">Team</span>
        </h1>
      </div>

      {/* Mission statement */}
      <div className="bg-chwf-yellow py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <p className="font-display text-chwf-black uppercase text-[clamp(1.5rem,3vw,3rem)] leading-tight max-w-3xl">
            We build teams the same way we build food — with integrity, no shortcuts, and kindness.
          </p>
        </div>
      </div>

      {/* Open roles */}
      <div className="bg-chwf-black grain py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <h2 className="font-display text-chwf-white uppercase text-[clamp(2rem,4vw,3.5rem)] leading-none mb-16">
            Open Positions
          </h2>
          <div className="flex flex-col gap-1">
            {roles.map((role) => (
              <div key={role.title} className="bg-white/5 p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                  <div className="flex flex-wrap gap-3 mb-2">
                    <p className="font-display text-chwf-white uppercase text-2xl">{role.title}</p>
                    <span className="font-display text-xs text-chwf-black bg-chwf-yellow px-3 py-1 uppercase tracking-widest self-center">
                      {role.type}
                    </span>
                  </div>
                  <p className="font-display text-xs text-white/40 uppercase tracking-widest mb-3">{role.location}</p>
                  <p className="font-sans text-white/60 text-sm leading-relaxed max-w-xl">{role.description}</p>
                </div>
                <Button
                  href="/contact"
                  variant="primary"
                  className="text-xs py-3 px-8 flex-shrink-0"
                >
                  Apply Now
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 8: Type check + verify all pages**

```bash
npx tsc --noEmit
bun dev
```

Visit `/contact`, `/catering`, `/careers`. Test form submission — check browser console for the logged output. Verify error state by submitting empty form.

- [ ] **Step 9: Commit**

```bash
git add app/careers/ app/catering/ app/contact/ app/actions/ components/forms/
git commit -m "feat: add Careers, Catering, and Contact pages with Server Actions"
```

---

## Task 13: 404 Page + SEO

**Files:**
- Create: `app/not-found.tsx`
- Modify: `app/layout.tsx` (add JSON-LD)
- Modify: `next.config.ts` (add sitemap)

**Interfaces:**
- Produces: Branded 404 page at any unmatched route; JSON-LD Restaurant schema on every page; auto-generated sitemap

- [ ] **Step 1: Create 404 page**

Create `app/not-found.tsx`:

```tsx
import type { Metadata } from 'next'
import Button from '@/components/ui/Button'

export const metadata: Metadata = {
  title: '404 — Page Not Found',
}

export default function NotFound() {
  return (
    <div className="bg-chwf-black min-h-screen grain flex items-center">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 py-32">
        <p className="font-display text-xs text-chwf-yellow uppercase tracking-[6px] mb-4">
          404
        </p>
        <h1 className="font-display text-chwf-white uppercase text-[clamp(3rem,10vw,9rem)] leading-none mb-6">
          Lost?<br />
          <span className="text-chwf-yellow">We Got You.</span>
        </h1>
        <p className="font-sans text-white/60 text-lg mb-12 max-w-md">
          This page doesn&apos;t exist. But the chicken does. Let&apos;s get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button href="/" variant="primary">Back to Home</Button>
          <Button href="/menu" variant="secondary">See the Menu</Button>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Add JSON-LD Restaurant schema to root layout**

In `app/layout.tsx`, add the JSON-LD script inside the `<body>`. Full updated file:

```tsx
import type { Metadata } from 'next'
import { anton, barlowCondensed, inter } from '@/lib/fonts'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Chick-in Waffle | No Shortcuts. Just Real Food.',
    template: '%s | Chick-in Waffle',
  },
  description:
    "Kansas City's boldest chicken & waffle spot. Hand-breaded tenders, loaded waffles, and 8 signature sauces. Download the app for rewards.",
  openGraph: {
    siteName: 'Chick-in Waffle',
    type: 'website',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'Chick-in Waffle',
  description: 'Hand-breaded chicken tenders and loaded waffles in Kansas City.',
  url: 'https://chick-in-waffle.com',
  telephone: '(816) 555-0101',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '123 Main St',
    addressLocality: 'Kansas City',
    addressRegion: 'MO',
    postalCode: '64105',
    addressCountry: 'US',
  },
  servesCuisine: ['American', 'Chicken', 'Waffles'],
  priceRange: '$$',
  sameAs: [
    'https://instagram.com/chick_in_waffle_co',
    'https://tiktok.com/@chickinwaffleco',
    'https://facebook.com/chickinwaffle',
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${barlowCondensed.variable} ${inter.variable}`}
    >
      <body className="bg-chwf-black text-chwf-white font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Nav />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
```

- [ ] **Step 3: Add sitemap route**

Create `app/sitemap.ts`:

```typescript
import type { MetadataRoute } from 'next'
import { menuCategories } from '@/data/menu'
import { getAllArticles } from '@/lib/mdx'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = 'https://chick-in-waffle.com'

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/menu`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/locations`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/our-story`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/news`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/careers`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/catering`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/contact`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.4 },
  ]

  const categoryRoutes: MetadataRoute.Sitemap = menuCategories.map((cat) => ({
    url: `${base}/menu/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const articles = await getAllArticles()
  const articleRoutes: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${base}/news/${a.slug}`,
    lastModified: new Date(a.date),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticRoutes, ...categoryRoutes, ...articleRoutes]
}
```

- [ ] **Step 4: Type check + verify 404 + sitemap**

```bash
npx tsc --noEmit
bun dev
```

Visit `http://localhost:3000/some-nonexistent-page` — expect branded 404 page.
Visit `http://localhost:3000/sitemap.xml` — expect XML sitemap with all routes.

- [ ] **Step 5: Commit**

```bash
git add app/not-found.tsx app/sitemap.ts app/layout.tsx
git commit -m "feat: add 404 page, JSON-LD schema, and sitemap"
```

---

## Task 14: Final Build Verification

**Files:** None created — verification only

- [ ] **Step 1: Production build**

```bash
bun run build
```

Expected: Build completes with 0 errors. All routes listed in output.

- [ ] **Step 2: Start production server and verify**

```bash
bun run start
```

Open `http://localhost:3000`. Visit every route:
- `/` — home, all 8 sections visible
- `/menu` — category grid
- `/menu/loaded-fries` — items grid
- `/locations` — 6 cards
- `/our-story` — story + values
- `/news` — article list
- `/news/welcome-to-the-new-site` — article renders
- `/careers` — role listings
- `/catering` — form + features
- `/contact` — form
- `/sitemap.xml` — valid XML

- [ ] **Step 3: Check for console errors**

Open browser DevTools on each page. Zero red errors expected.

- [ ] **Step 4: Create .env.local template**

Create `.env.local.example` (not `.env.local` — that stays out of git):

```
# App store links (replace before launch)
NEXT_PUBLIC_APP_STORE_URL=https://apps.apple.com/app/chick-in-waffle/
NEXT_PUBLIC_GOOGLE_PLAY_URL=https://play.google.com/store/apps/details?id=com.chickinwaffle

# Email (add when integrating Resend)
RESEND_API_KEY=

# Maps
NEXT_PUBLIC_GOOGLE_MAPS_KEY=
```

- [ ] **Step 5: Final commit**

```bash
git add .env.local.example
git commit -m "feat: add env template — site complete, ready for content + asset handoff"
```

---

## Client Handoff Checklist

Before launch, the following items require content from the client:

| Item | File | What's needed |
|---|---|---|
| Hero background photo | `public/hero-bg.jpg` | High-res food photo |
| Founders photo | `public/founders.jpg` | Photo of Dennis & Sara |
| Menu category images | `public/menu/*.jpg` | 5 category hero images |
| Menu item images | `public/menu/*.jpg` | 2+ images per category |
| News placeholder image | `public/news/welcome.jpg` | Any brand photo |
| App Store URL | `.env.local` | Real App Store link |
| Google Play URL | `.env.local` | Real Play Store link |
| Real stats | `components/home/StatsBar.tsx` | Actual customer/waffle counts |
| Real location data | `data/locations.ts` | Verified addresses, phones, hours |
| Real menu data | `data/menu.ts` | All items, prices, descriptions |
| Email addresses | `app/contact/page.tsx` | Verified contact emails |
| Toast Tab ordering URLs | `data/locations.ts` | Per-location ordering links |
