# DESIGN.md — Shima Boutique (`shima شیما`)

Design specification for **Shima Boutique (`shima شیما` / `بوتیک شیما`)**, a Persian RTL luxury & curated Turkish apparel boutique storefront built with React 19, Vite 7, React Router DOM 7, and Tailwind CSS v4.

## Brand Identity

- **Title:** `shima شیما`
- **Persian / Latin:** `بوتیک شیما` · `Boutique Shima`
- **Location:** لاهیجان، خیابان شیشه‌گران، روبه‌روی خیابان نیما
- **Phone:** `01342231425` (`۰۱۳-۴۲۲۳۱۴۲۵`)
- **Channels:** Instagram `@boutique.shima` · Telegram `t.me/Shimaboutiq`
- **Logo Assets:** `public/images/shima-logo.png` (calligraphy logotype), `public/images/shima-mark.png` (favicon / circular badge)

## Color Tokens (`src/index.css`)

| Token | Hex | Role |
|---|---|---|
| `--color-ink` | `#16130f` | Primary text, dark sections, primary CTAs, footer/ticker background |
| `--color-ink-2` | `#241f19` | Elevated dark surface |
| `--color-bone` | `#ede7dc` | Primary page canvas |
| `--color-bone-2` | `#e4dccd` | Secondary warm surface |
| `--color-porcelain` | `#f8f5ef` | Header, mega-menu, drawers, summary cards |
| `--color-clay` | `#b7a58c` | Scrollbar thumb |
| `--color-bronze` | `#a9865a` | Primary accent |
| `--color-bronze-2` | `#c3a87f` | Light metallic accent on dark surfaces |

## Typography

- `--font-sans`: `"Vazirmatn", ui-sans-serif, system-ui, sans-serif`
- `--font-display`: `"Cormorant Garamond", "Vazirmatn", serif` (`.eyebrow` Latin captions)
