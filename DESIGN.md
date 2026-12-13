# Alpagut — Design

The site is the team's key visual continued downward: a cold, misty sky in white, cobalt and navy, where the mountains and the logo live.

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

Type: Panchang 700 (hero headline, slanted -11° with `skewX`, like the key visual), Panchang 500 (other headings and big values), General Sans 400/500/600 (text, labels, header menu). All from Fontshare, served from `public/fonts`. Display sizes use `clamp()`; body 16–17px, measure ≤ 62ch.

## Vocabulary

- **Tracked label** (`.label`): 0.75rem, 0.42em tracking, caps. Used for chrome (nav, header), data terms and dates. Never as a kicker above a heading.
- **Hairline** (`.rule`, `border-navy/20`): 1px, starts and ends in open air. Draws in once during the intro.
- **Star**: the four-point star from the key visual. Marks scroll position on the rail.
- **Buttons** (`.btn`): square corners, 1px border, 48px min height. `btn-solid` on light, `btn-light` / `btn-ghost-dark` on dark. The hero and the header use the pill form (`.btn-pill`, `.btn-outline`) with a small arrow (`Arrow.astro`) that nudges right on hover.
- **Plates**: duotone photos with their baked logos removed (`npm run assets`); the logo is a live SVG on top, positioned in plate percentages so it stays pinned to the art.

## Hero (Aralık 2026)

Takımın sadeleştirilmiş hero tasarımı: gün doğumunda sisli dağlar, sağda büyük kobalt logo, solda "Geleceğin / Kanatlarında" başlığı, kısa açıklama ve iki hap buton (Takımımızı keşfet, Sponsor olun). Header görselin üstünde şeffaf: solda logo ve isim, ortada çizgilerle ayrılmış menü (Hakkımızda, Takımımız, Sponsorluk, İletişim), sağda TEKNOFEST bağlantısı, altta ince çizgi. Biraz kaydırınca header buzlu açık zemine geçer. Sol altta "Aşağı kaydır".

Görseldeki yazılar ve butonlar `npm run assets` ile silinir (`hero-plate`), logo ve tüm yazılar gerçek sayfa öğesidir. Plaka %85 noktasından hizalanır, böylece dar ekranlarda logo kadrajda kalır. Telefonda ve dikey ekranlarda (`stack:` kırılımı) üstte logo kadrajı, altında metin ve alt alta butonlar. Sosyal medya ikonları takımın hesapları belli olunca eklenecek; slayt göstergesi kullanılmadı (tek görsel).

## Rol dağılımı ve sponsorluk: tek gökyüzü

İki bölüm aynı gökyüzü görselini (sky-plate) paylaşır: görsel ekrana yapışık (sticky) durur, metin üzerinden akar, aralarında kesim olmaz. Kaydırdıkça görsel anka silüetinden dağa doğru yavaşça kayar. Rol dağılımı kartsız, metin listesidir: numara, rol, açıklama ve aralarında ince beyaz çizgi. Okunabilirlik için soldan lacivert bir perde (scrim) vardır.

## Motion (src/scripts/motion.ts)

Hero'da tek açılış zaman çizelgesi. Lenis ile yumuşak kaydırma (dokunmatikte telefonun kendi kaydırması). Hero'dan çıkarken görsel yavaş kalır, yazı yukarı süzülerek kaybolur, alttaki sis gökyüzüne bağlanır. Başlıklar maskeli satırlar hâlinde yükselir, rol satırlarında çizgi çizilir sonra metin yerleşir. `prefers-reduced-motion` açıkken bunların hepsi kapalıdır; içerik JavaScript olmadan da görünür.

## Layout rhythm

Hero (mountain plate, logo) → mist → one shared sky for hakkımızda, roles and sponsor → künye footer (`#iletisim`). The eagle plate is kept only for the promo video (`video/`).
