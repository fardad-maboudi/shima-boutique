# DESIGN.md — Atelier Noqre (آتِلیهٔ نُقره)

> Canonical design language and visual specification for **Atelier Noqre** (`آتِلیهٔ نُقره`), a Tehran-based luxury Persian fashion house and editorial e-commerce storefront built on Next.js 16, React 19, and Tailwind CSS v4.

---

## 1. Design Philosophy & Aesthetic Direction

- **Editorial Quiet Luxury (RTL-First):** Warm limestone and parchment surfaces (`bone`, `porcelain`) paired with deep espresso ink (`ink`), burnished metallic accents (`bronze`), zero-radius architectural edges, and generous vertical negative space (`py-20` to `py-32`).
- **Bilingual Rhythm (Persian + Latin):** Primary copy, navigation, and numerals (`fa-IR`) flow right-to-left (`dir="rtl"`) in **Vazirmatn** at light weights (`200`–`300`), punctuated by compact uppercase **Cormorant Garamond** Latin metadata labels (`.eyebrow`) set `dir="ltr"`.
- **Material Tactility & Restraint:** Photography drives emotion (`aspect-[3/4]`, `3/4.4`, `4/5`, `7/10`). Borders are ultra-thin `1px` hairlines (`10%`–`14%` ink opacity) rather than drop shadows; shadows are reserved strictly for floating overlays (`CartDrawer`) and the hover preview card (`CategoryIndex`).

---

## 2. Color System & Semantic Tokens

Defined in `src/app/globals.css` inside `@theme`:

| Token | Hex | Role & Usage |
|---|---|---|
| `--color-ink` | `#16130f` | Primary foreground text, dark editorial sections, primary CTA fill, footer/ticker background |
| `--color-ink-2` | `#241f19` | Elevated dark surface (image placeholders inside dark sections) |
| `--color-ink-3` | `#3a332b` | Reserved dark-mode tertiary surface *(currently unused in components)* |
| `--color-bone` | `#ede7dc` | Primary page canvas (`html`, `body`), text on dark surfaces |
| `--color-bone-2` | `#e4dccd` | Secondary warm surface (lookbook band, image loading skeleton `.img-fade`, scrollbar track) |
| `--color-porcelain` | `#f8f5ef` | Elevated light surface (sticky header, mega-menu, cart drawer, search overlay, checkout summary card, badges) |
| `--color-sand` | `#ded3c1` | Reserved warm sand divider/tint *(currently unused in components)* |
| `--color-clay` | `#b7a58c` | Scrollbar thumb default, muted warm neutral |
| `--color-bronze` | `#a9865a` | Primary brand accent (eyebrow indices, hover links, active borders, discount badge, cart badge, focus underline) |
| `--color-bronze-2` | `#c3a87f` | Light metallic accent used on dark (`ink`) backgrounds (`SiteFooter`, dark editorial sections, ticker diamonds `◆`) |

### Recommended Semantic Additions (from Audit)
- `--color-danger`: `#9e3b33` (warm editorial crimson) to replace hardcoded `red-500` / `red-600` validation and delete-hover states.
- Avoid `text-ink/30`–`text-ink/40` on `bone` and `text-bone/35`–`text-bone/45` on `ink` for legible UI text; enforce a minimum `ink/60` (`#16130f` at 60%) or `bone/65` floor for body/helper text.

---

## 3. Typography & Bilingual Rules

### Font Families
- `--font-sans`: `"Vazirmatn", ui-sans-serif, system-ui, sans-serif` — Primary UI, headings, body copy, and Persian numerals (`font-feature-settings: "ss02"`). Loaded weights: `100..900`.
- `--font-display`: `"Cormorant Garamond", "Vazirmatn", serif` — Editorial Latin `.eyebrow` labels and micro-captions. Loaded weights: `300, 400, 500, 600` (regular & italic).

### Type Scale & Hierarchy

| Role | Size (Mobile → Desktop) | Weight | Leading / Tracking |
|---|---|---|---|
| **Hero Display (`h1`)** | `36px–40px` → `64px–76px` | `font-extralight` (`200`) | `leading-[1.12–1.15]`, `tracking-[-0.01em]` |
| **Page Title (`h1`)** | `30px–34px` → `48px–54px` | `font-extralight` (`200`) | `leading-[1.2]` |
| **Section Heading (`h2`)** | `26px–30px` → `34px–44px` | `font-extralight` (`200`) or `font-light` (`300`) | `leading-[1.25–1.35]` |
| **Card / Editorial Subhead (`h3`)** | `17px–22px` | `font-light` (`300`) or `400` | `leading-8` to `leading-9` |
| **Body Copy** | `14px–16px` | `font-light` (`300`) or `400` | `leading-8` to `leading-[2.1]` |
| **UI Control / Nav / Price** | `13px–14px` | `400`–`500` | Compact (`1.2–1.5`) |
| **Persian Micro Label (`.micro-fa`)** | `12px` (`0.75rem`) | `500` | `letter-spacing: 0.12em` (RTL-safe) |
| **Latin Eyebrow (`.eyebrow`)** | `11px` (`0.6875rem`) or `9px` | `500` | `letter-spacing: 0.34em`, `uppercase`, `dir="ltr"` |

> **Critical Bilingual Rule:** Never apply `.eyebrow` to Persian text. `.eyebrow` enforces `direction: ltr` and `0.34em` letter-spacing, which breaks connected Persian cursive script. Use `.micro-fa` for Persian micro-labels and `.eyebrow` strictly for Latin/English strings.

---

## 4. Layout, Grid & Spacing

- **Container Width:** `max-w-[1680px]` across storefront sections; `max-w-[1400px]` for feature imagery; `max-w-[1100px]` for search overlay; `max-w-[900px]` for order confirmation and article headers; `max-w-[760px]` for long-form journal prose.
- **Horizontal Gutters:** `px-4 md:px-10` (`16px` mobile, `40px` desktop).
- **Section Vertical Rhythm:** `py-14 md:py-20` (standard bands), `py-20 md:py-28` / `py-24 md:py-32` (major editorial sections).
- **Product Grid:** `grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4`, with staggered editorial offset (`lg:mt-16` on odd cards in Home featured grid) and alternating tall aspect ratios (`aspect-[3/4.4]` on `index % 4 === 0`).
- **Fixed Chrome Offset:** Header height is `96px` (`h-8` ticker + `h-16` bar) on `< md` and `112px` (`h-8` + `h-20`) on `md+`. Sticky rails should use `top-24 md:top-[112px]` (or `lg:top-[130px]` for sidebars with `18px` breathing room).

---

## 5. Surfaces, Borders & Elevation

- **Corner Radius:** Sharp `0px` architectural corners on all cards, buttons, inputs, and drawers. `rounded-full` is reserved strictly for color swatches, search tag pills, and the header cart count badge.
- **Hairline Dividers:** `1px` borders using `color-mix(in oklab, var(--color-ink) 14%, transparent)` (`.hairline`, `.hairline-t`, `.hairline-b`) or `border-ink/10`–`border-ink/15`.
- **Elevation:**
  - Floating Drawer (`CartDrawer`): `shadow-[0_0_60px_rgba(22,19,15,0.18)]`
  - Hover Preview (`CategoryIndex`): `shadow-[0_24px_60px_rgba(22,19,15,0.14)]`
  - Translucent Overlays: `bg-porcelain/92` to `bg-porcelain/98` with `backdrop-blur-xl`

---

## 6. Component Patterns

- **Buttons & CTAs:**
  - *Primary Dark:* `bg-ink text-bone px-7 py-3.5 text-[13px] transition-colors hover:bg-bronze`
  - *Primary Light (on Hero):* `bg-bone text-ink px-7 py-3.5 text-[13px] transition-colors duration-500 hover:bg-bronze hover:text-bone`
  - *Outline:* `border border-ink/20 px-7 py-3.5 text-[13px] text-ink hover:border-bronze hover:text-bronze` (or `border-bone/40 text-bone hover:border-bone` on dark)
  - *Editorial Underlined Link (`.link-line`):* `1px` animated bottom underline expanding from the inline-start (right) edge.
- **Form Inputs (`.input-base`):** Bottom-border-only underline (`border-b` at `ink/22%`) transitioning to `--color-bronze` on focus.
- **Product Card (`ProductCard`):** Dual cross-fading images on hover, top-start translucent badge (`bg-porcelain/90 backdrop-blur`), top-end bronze discount badge (`تخفیف`), bottom-end Persian index (`mix-blend-difference`), and slide-up quick-add bar.
- **Section Header (`SectionHead`):** Indexed eyebrow row (`index` + `40px` hairline + Latin `eyebrow`), display `h2`, optional Latin subtitle, description, and arrow link (`←`).

---

## 7. Motion & Accessibility

- **Easing Curve:** Luxury architectural deceleration `cubic-bezier(0.16, 1, 0.3, 1)` across scroll reveals (`.reveal`, `1s`), drawers (`600ms`), and line animations (`500ms`).
- **Image Transitions:** Long, unhurried hover scales (`duration-[1100ms]` to `duration-[1400ms] ease-out`).
- **Hero Ambient Zoom:** `slow-zoom` (`22s ease-out forwards`, scale `1.02` → `1.14`).
- **Marquee:** Infinite linear translation (`38s` ticker/materials, `70s` footer wordmark).
- **Reduced Motion:** Global `@media (prefers-reduced-motion: reduce)` collapses all animation and transition durations to `0.01ms`.
- **RTL & A11y Requirements:**
  - Use logical CSS properties (`start`, `end`, `ps-`, `pe-`, `border-s-`) for directional layout.
  - Mark `dir="ltr"` explicitly on phone numbers, emails, postal codes, order numbers, and `.eyebrow` Latin labels.
  - Provide `:focus-visible` indicators, dialog ARIA attributes (`role="dialog"`, `aria-modal="true"`), and keyboard/touch access for product quick-add.
