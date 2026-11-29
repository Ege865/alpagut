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

## Rol dağılımı ve sponsorluk: tek gökyüzü

İki bölüm aynı gökyüzü görselini (sky-plate) paylaşır: görsel ekrana yapışık (sticky) durur, metin üzerinden akar, aralarında kesim olmaz. Kaydırdıkça görsel anka silüetinden dağa doğru yavaşça kayar. Rol dağılımı kartsız, metin listesidir: numara, rol, açıklama ve aralarında ince beyaz çizgi. Okunabilirlik için soldan lacivert bir perde (scrim) vardır.

## Motion (src/scripts/motion.ts)

Hero'da tek açılış zaman çizelgesi. Lenis ile yumuşak kaydırma (dokunmatikte telefonun kendi kaydırması). Hero'dan çıkarken görsel yavaş kalır, yazı yukarı süzülerek kaybolur, alttaki sis gökyüzüne bağlanır. Başlıklar maskeli satırlar hâlinde yükselir, rol satırlarında çizgi çizilir sonra metin yerleşir. `prefers-reduced-motion` açıkken bunların hepsi kapalıdır; içerik JavaScript olmadan da görünür.

## Layout rhythm

Hero (eagle plate) → mist → one shared sky for hakkımızda, roles and sponsor. No footer: the sponsor section carries the contact.
