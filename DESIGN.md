# Alpagut — Design

The site is the team's key visual continued downward: a cold, misty sky in white, cobalt and navy, where the eagle, the mountain and the logo live.

## Tokens (src/styles/global.css, `@theme`)

| Token | Value | Role |
|---|---|---|
| `mist` | #F4F6F9 | Page ground (60%) |
| `haze` | #E6EBF2 | Second light field (mission section) |
| `frost` | #C9D4E4 | Ghost lines |
| `ice` | #B9C9E6 | Secondary text on navy, smallest score bar |
| `cobalt` | #003CB3 | Logo blue, primary action, the drawn course, active state (10%) |
| `navy` | #0B2A6F | Headings, Ekip field (30%) |
| `abyss` | #061A4A | Destek scrim, footer |
| `ink` | #0E1B3D | Body text |
| `steel` | #46557A | Secondary text on light (6.2:1 on haze) |

Type: Panchang 500 (wide display, headings and big values), General Sans 400/500 (text, labels). Both from Fontshare. Display sizes use `clamp()`; body 16–17px, measure ≤ 62ch.

## Vocabulary

- **Tracked label** (`.label`): 0.75rem, 0.42em tracking, caps. Used for chrome (nav, header), data terms and dates. Never as a kicker above a heading.
- **Hairline** (`.rule`, `border-navy/20`): 1px, starts and ends in open air. Draws in once during the intro.
- **Star**: the four-point star from the key visual. Marks scroll position on the rail.
- **Buttons** (`.btn`): square corners, 1px border, 48px min height. `btn-solid` on light, `btn-light` / `btn-ghost-dark` on dark.
- **Plates**: duotone photos with their baked logos removed (`npm run assets`); the logo is a live SVG on top, positioned in plate percentages so it stays pinned to the art.

## Rol dağılımı (birebir görsel)

`#ekip` bölümü takımın rol görselini (src/assets/raw/roles.webp) yeniden kurar. 1280px ve üstünde sahne görselin kendi ölçüsünü kullanır: `1cqw = 16.72px` (1672px genişlik), kartlar 288px, aralık 27px, üst 394px, köşe 24px; ince çizgiler görseldeki gibi kalın parça + eğik basamak + solan ince çizgi. 1280px altında logo üstte, kartlar 3+2, mobilde tek sütun akar. Kartların numarası, ikonu ve alt çubuğu kullanıcının görselinden geldiği için bilinçli olarak korunur.

## Motion (src/scripts/motion.ts)

One intro timeline in the hero (plate settles, mark turns in, wordmark letters rise, rules draw). The right rail star follows the reader. In the role section the rules and card bars draw in once. Everything is off under `prefers-reduced-motion`; content is visible without JavaScript.

## Layout rhythm

Hero (eagle plate) → role cards (light sky plate) → sponsor field (dark sky plate). No footer: the sponsor section carries the contact.
