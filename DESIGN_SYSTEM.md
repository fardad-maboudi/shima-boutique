# DESIGN_SYSTEM.md — Atelier Noqre Design System & Codebase Audit

Comprehensive design system specification, token reference, component inventory, and technical UI/UX audit of **Atelier Noqre (`آتِلیهٔ نُقره`)**.

---

## Part 1 — System Architecture & Styling Stack

| Layer | Implementation | Source |
|---|---|---|
| Framework | Next.js `16.4.6` (App Router), React `19.2.6` | `package.json` |
| Styling Engine | Tailwind CSS `4.1.17` (`@tailwindcss/postcss`) | `src/app/globals.css`, `postcss.config.mjs` |
| Document Locale | `lang="fa"`, `dir="rtl"` | `src/app/layout.tsx`, `src/app/globals.css` |
| Number & Currency Formatting | `Intl.NumberFormat("fa-IR")`, Toman (`تومان`), Jalali dates | `src/lib/format.ts` |
| Image Delivery | Remote Pexels URLs (`images.pexels.com`, `videos.pexels.com`) | `next.config.ts`, `src/lib/seed-data.ts` |

---

## Part 2 — Complete Token Inventory

### 2.1 Color Palette (`@theme` in `src/app/globals.css`)

| CSS Variable | Value | Tailwind Utilities | Status |
|---|---|---|---|
| `--color-ink` | `#16130f` | `bg-ink`, `text-ink`, `border-ink` | Active |
| `--color-ink-2` | `#241f19` | `bg-ink-2` | Active (1 usage: `src/app/page.tsx`) |
| `--color-ink-3` | `#3a332b` | `*-ink-3` | Defined, unused |
| `--color-bone` | `#ede7dc` | `bg-bone`, `text-bone` | Active (base canvas) |
| `--color-bone-2` | `#e4dccd` | `bg-bone-2` | Active (secondary surface) |
| `--color-porcelain` | `#f8f5ef` | `bg-porcelain`, `text-porcelain` | Active (elevated cards/overlays) |
| `--color-sand` | `#ded3c1` | `*-sand` | Defined, unused |
| `--color-clay` | `#b7a58c` | `scrollbar-thumb` | Active in CSS only |
| `--color-bronze` | `#a9865a` | `text-bronze`, `bg-bronze`, `border-bronze` | Active (primary accent) |
| `--color-bronze-2` | `#c3a87f` | `text-bronze-2` | Active (accent on dark `ink`) |

**Hardcoded Colors Found Outside `@theme`:**
- `src/app/layout.tsx:29`: `themeColor: "#16130f"` (matches `--color-ink`)
- `src/app/icon.svg:2-4`: `#16130f`, `#c3a87f`, `#a9865a`
- `src/app/checkout/page.tsx:216`: `accent-[#a9865a]` (can use `accent-bronze`)
- `src/components/cart-drawer.tsx:127`, `src/app/cart/page.tsx:101`, `src/components/newsletter-form.tsx:75`, `src/app/checkout/page.tsx:228`: Tailwind default `text-red-500`, `text-red-600`, `border-red-500`, `bg-red-500/5`

### 2.2 Typography Tokens

```css
--font-sans: "Vazirmatn", ui-sans-serif, system-ui, sans-serif;
--font-display: "Cormorant Garamond", "Vazirmatn", serif;
```

- **Global base (`body`):** `font-family: var(--font-sans)`, `font-feature-settings: "ss02"`, `-webkit-font-smoothing: antialiased`, `text-rendering: optimizeLegibility`.
- **Google Fonts (`src/app/layout.tsx`):**
  - `Cormorant Garamond`: `ital,wght@0,300;0,400;0,500;0,600;1,300;1,400`
  - `Vazirmatn`: `wght@100..900`

### 2.3 Custom CSS Utilities (`src/app/globals.css`)

| Utility | Definition Summary | Intended Use |
|---|---|---|
| `.no-scrollbar` | Hides horizontal/vertical scrollbars (`scrollbar-width: none`, `::-webkit-scrollbar`) | Horizontal carousels & filter rails |
| `.eyebrow` | `0.6875rem` (`11px`), `letter-spacing: 0.34em`, `uppercase`, `font-weight: 500`, `direction: ltr`, `--font-display` | **Latin-only** section kickers & metadata |
| `.micro-fa` | `0.75rem` (`12px`), `letter-spacing: 0.12em`, `font-weight: 500` | Persian micro-labels (form labels, variant headers) |
| `.hairline` | `border-color: color-mix(in oklab, var(--color-ink) 14%, transparent)` | Hairline border color override |
| `.hairline-t` / `.hairline-b` | `1px solid` top/bottom border at `14%` `--color-ink` | Section dividers & accordion rows |
| `.reveal` / `.reveal-in` | `opacity: 0; translateY(30px)` → `1; 0` over `1s cubic-bezier(0.16, 1, 0.3, 1)` | Scroll-triggered entrance via `Reveal` |
| `.img-fade` | `background-color: var(--color-bone-2)` | Placeholder surface behind lazy images |
| `.link-line` | Animated `1px` `::after` underline, `scaleX(0→1)`, `0.5s cubic-bezier(0.16, 1, 0.3, 1)` | Editorial inline text links |
| `.input-base` | Bottom-border-only transparent input (`ink/22%` → `--color-bronze` on focus) | Checkout inputs, textareas, selects |

### 2.4 Motion & Keyframes (`src/app/globals.css`)

| Token / Keyframe | Spec | Usage |
|---|---|---|
| `--animate-marquee` | `marquee 38s linear infinite` (`0` → `-50%` X) | Top announcement ticker, Home material strip |
| `--animate-marquee-slow` | `marquee 70s linear infinite` | Footer brand wordmark marquee |
| `--animate-slow-zoom` | `slow-zoom 22s ease-out forwards` (`scale(1.02)` → `1.14`) | Hero imagery (`Home`, `Collection`, `About`) |
| `--animate-fade-in` | `fade-in 0.9s ease-out both` | Defined, unused |
| `--animate-line` | `line-grow 1.1s cubic-bezier(0.16, 1, 0.3, 1) both` | Defined, unused |
| `@keyframes rise` | `translateY(28px)` + `opacity: 0→1` | Defined, unused |

---

## Part 3 — Component & Pattern Catalog

| Component | File | Key Patterns & Tokens |
|---|---|---|
| `SiteHeader` | `src/components/site-header.tsx` | Fixed `z-50`, `h-8` dark ticker + `h-16 md:h-20` 3-column nav (`1fr auto 1fr`), desktop mega-menu (`max-h-[520px]`), mobile fullscreen drawer (`z-[70]`) |
| `SiteFooter` | `src/components/site-footer.tsx` | Full-bleed `bg-ink text-bone`, `70s` wordmark marquee, 4-column link grid (`1.4fr 1fr 1fr 1fr`), 3-column atelier metadata, `NewsletterForm` |
| `SectionHead` | `src/components/section-head.tsx` | `light` / `dark` tone prop, indexed eyebrow row (`index` + `w-10 h-px` + Latin `eyebrow`), `h2`, optional Latin sub-eyebrow, arrow CTA |
| `ProductCard` | `src/components/product-card.tsx` | Dual-image hover crossfade (`1100ms`), `aspect-[3/4]` or `aspect-[3/4.4]` (`tall`), top-start badge, top-end discount badge, bottom-end index, desktop quick-add bar |
| `ProductView` | `src/components/product-view.tsx` | Thumbnail strip + zoomable `3/4` primary photo (`scale-[1.35]`), sticky details (`lg:top-[130px]`), color circles, rectangular size chips, qty stepper, `details/material/shipping` accordion |
| `CategoryIndex` | `src/components/category-index.tsx` | Divided interactive list (`divide-y divide-ink/10`) with sticky floating `230x300` preview card on `md+` |
| `CartDrawer` | `src/components/cart-drawer.tsx` | Backdrop `z-[90]`, `start-0` slide-over `z-[95]` (`max-w-[430px]`), free-shipping progress bar (`FREE_SHIPPING_THRESHOLD = 15,000,000` Toman) |
| `SearchOverlay` | `src/components/search-overlay.tsx` | Fullscreen `z-[80]`, debounced `240ms` fetch to `/api/search`, quick-filter pill tags, Escape-key close |
| `NewsletterForm` | `src/components/newsletter-form.tsx` | `dark` / `light` tone, `dir="ltr"` email input, inline status feedback |
| `Reveal` | `src/components/reveal.tsx` | `IntersectionObserver` (`threshold: 0.08`, `rootMargin: 0px 0px -8% 0px`), configurable `delay` and polymorphic `as` tag |

---

## Part 4 — Z-Index Layering Map

| Layer | `z-index` | Component |
|---|---|---|
| Sticky Shop Filter Rail | `z-30` | `src/app/shop/page.tsx` |
| Fixed Site Header + Mega Menu | `z-50` | `src/components/site-header.tsx` |
| Mobile Navigation Drawer | `z-[70]` | `src/components/site-header.tsx` |
| Search Overlay | `z-[80]` | `src/components/search-overlay.tsx` |
| Cart Drawer Backdrop | `z-[90]` | `src/components/cart-drawer.tsx` |
| Cart Drawer Panel | `z-[95]` | `src/components/cart-drawer.tsx` |

---

## Part 5 — Codebase UI/UX Audit Findings

Below are all issues and inconsistencies identified directly during the source audit, ordered by severity.

### High Severity

1. **Broken Local Image Assets on `/about` (`404`)**
   - **Location:** `src/app/about/page.tsx:36` (`src="/images/atelier.jpg"`) and `src/app/about/page.tsx:171` (`src="/images/editorial-split.jpg"`).
   - **Finding:** There is no `public/` directory in the project. Both images fail to load (`404`).
   - **Fix:** Add those two images to `public/images/` or replace them with valid `images.pexels.com` URLs like the rest of the codebase.

2. **`.eyebrow` Utility Misapplied to Persian Strings (Broken BiDi & Letter-Spacing)**
   - **Location:**
     - `src/app/shop/page.tsx:73` (`{faDigits(products.length)} محصول`)
     - `src/components/site-header.tsx:174` (`دسته‌بندی‌ها`)
     - `src/components/site-footer.tsx:125` (`فروشگاه`, `کالکشن‌ها`, `آتِلیه` via `FooterColumn`)
     - `src/components/cart-drawer.tsx:31` (`... قطعه`)
     - `src/app/cart/page.tsx:18` (`... قطعه`)
     - `src/components/section-head.tsx:31` (`index` when Persian digits like `"۰۲"` are passed)
   - **Finding:** `.eyebrow` (`src/app/globals.css:148-155`) sets `direction: ltr; letter-spacing: 0.34em; text-transform: uppercase;`. Applied to Persian cursive text, `0.34em` letter-spacing disconnects Arabic/Persian glyphs and `direction: ltr` risks mixed-script reordering.
   - **Fix:** Use `.micro-fa` for Persian micro-labels, and keep `.eyebrow` exclusively for English/Latin text.

3. **Quick-Add Inaccessible on Mobile & Keyboard (`ProductCard`)**
   - **Location:** `src/components/product-card.tsx:86-127`.
   - **Finding:**
     - Quick-add buttons are `hidden ... md:flex` and controlled solely by React `hover` state (`onMouseEnter`/`onMouseLeave`), making them unreachable via touch on mobile and invisible to keyboard `Tab` focus.
     - Line 88 duplicates `translate-y-full` alongside the conditional `${hover && !sizeOpen ? "translate-y-0" : "translate-y-full"}`.
     - Line 96 checks `{sizeOpen ? "سایز را انتخاب کنید" : "افزودنِ سریع"}` inside a block that hides as soon as `sizeOpen` becomes `true`.
   - **Fix:** Support `group-focus-within:translate-y-0` alongside hover, remove the dead `sizeOpen` ternary on line 96 and duplicate `translate-y-full` class, and decide on an explicit mobile quick-add affordance (or rely cleanly on the product detail page).

4. **WCAG Contrast Failures on Low-Opacity Muted Text & Small Bronze Links**
   - **Location:** Multiple files (`section-head.tsx`, `product-card.tsx`, `category-index.tsx`, `site-footer.tsx`, `checkout/page.tsx`, `about/page.tsx`).
   - **Finding:**
     - `text-ink/30`–`text-ink/40` on `bone` (`#ede7dc`) and `text-bone/35`–`text-bone/45` on `ink` (`#16130f`) drop well below WCAG 2.1 AA (`4.5:1` for normal text).
     - `text-bronze` (`#a9865a`) at `11px–14px` on `bone`/`porcelain` yields ~`2.7–3.1:1`, failing AA for small text (`< 18px` / `14px bold`).
   - **Fix:** Raise muted neutral text floors (`ink/60` on light, `bone/65` on dark) for readable metadata, and introduce a darker bronze text variant (e.g., `--color-bronze-ink: #806139`) for `11px–14px` links and labels on light backgrounds.

### Medium Severity

5. **Missing Dialog Semantics, Escape Handling & Focus Management on Overlays**
   - **Location:** `src/components/cart-drawer.tsx:21`, `src/components/site-header.tsx:223`, `src/components/search-overlay.tsx:72`.
   - **Finding:** None of the three modal overlays declare `role="dialog"` or `aria-modal="true"` or lock background `body` scroll. `CartDrawer` and the mobile navigation drawer also lack `Escape` key closing.
   - **Fix:** Add `role="dialog"`, `aria-modal="true"`, `aria-label`, Escape listeners, and focus restoration when opening/closing overlays.

6. **Interactive Controls Missing ARIA States & Focus-Visible Styles**
   - **Location:** `src/app/globals.css:113-135`, `src/components/product-view.tsx:155-186, 224-250`, `src/components/search-overlay.tsx:98`.
   - **Finding:**
     - `.input-base` and `SearchOverlay` input suppress `outline: none`, and buttons/links across the app lack `:focus-visible` ring styling.
     - `ProductView` accordion buttons lack `aria-expanded` / `aria-controls`.
     - `ProductView` color swatches lack `aria-pressed`.
     - `ProductView:179` renders `"راهنمایِ اندازه"` (Size Guide) as a non-interactive `<span>` with no click handler or modal.
   - **Fix:** Add global `:focus-visible` ring (`2px solid var(--color-bronze)` with offset), add `aria-expanded`/`aria-pressed`, and either wire up the Size Guide drawer or remove the misleading label.

7. **Mobile Sticky Filter Gap on `/shop` & Header Transparency Behavior**
   - **Location:** `src/app/shop/page.tsx:87`, `src/app/layout.tsx:48`, `src/components/site-header.tsx:53-55`.
   - **Finding:**
     - `ShopPage` sets `sticky top-[112px]` across all viewports, even though `SiteHeader` is `96px` (`h-8 + h-16`) below `md`, leaving a `16px` gap on mobile scroll.
     - `layout.tsx` inserts `<div className="h-24 md:h-28" aria-hidden />` above `<main>`, so when `SiteHeader` is `bg-transparent` at scroll `0`, it sits over the solid `bone` spacer rather than bleeding over hero photography on `/`, `/collections/[slug]`, and `/about`.
   - **Fix:** Update `/shop` sticky filter rail to `top-24 md:top-[112px]`. Decide whether the header should always have `bg-porcelain/92` or overlap full-bleed hero routes intentionally.

### Low Severity & Cleanup

8. **Layout Bug in Collection Cards Grid (`src/app/collections/page.tsx:55`)**
   - Inside `space-y-4`, the second column renders an `aspect-[4/5]` image above `<div className="flex h-full ...">`. `h-full` forces the metadata box to take 100% of the parent height and overflow downward past the row. Replace `h-full` with `flex-1` inside a `flex flex-col` column or let it size to content.

9. **Hardcoded Section Index on Product Page (`src/app/product/[slug]/page.tsx:122`)**
   - Passes `index={faDigits(2)}` (`۲`) to `SectionHead` even though there is no section `۰۱` above it.

10. **Unused CSS Tokens & Inconsistent Border Opacities**
    - `src/app/globals.css` defines `--color-ink-3`, `--color-sand`, `--animate-fade-in`, `--animate-line`, and `@keyframes rise` without any consumers.
    - Hairline borders vary ad hoc between `border-ink/10`, `border-ink/12`, `border-ink/15`, and `.hairline` (`14%`). Standardize on `.hairline` / `border-ink/12`.
    - `src/app/icon.svg` renders a geometric `"A"` monogram rather than a `"ن"` / `"N"` mark for **نُقره / Atelier Noqre**.
    - All `<img>` elements bypass `next/image` (with ESLint disables), despite `remotePatterns` being configured in `next.config.ts`.
