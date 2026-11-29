# Alpagut İHA sitesi

Üst klasördeki genel tasarım kuralları (AI slop yasağı, Fontshare, GSAP, slop kontrolü) burada da geçerli.

## Proje bilgileri

- Framework: Astro 7 (statik çıktı) + Tailwind CSS 4 (`@tailwindcss/vite`) + GSAP 3.15 (ScrollTrigger)
- Fontlar: Fontshare CSS API, Panchang 500 + General Sans 400/500/600 (her aile ayrı <link>; Fontshare tek istekte ikinci ailenin ağırlıklarını kırpıyor)
- Geliştirme: `npm run dev` (port 4321), build: `npm run build`, görsel hazırlama: `npm run assets`
- Yayın: `npm run deploy` (scripts/deploy.sh) build alıp `gh-pages` dalına gönderir; GitHub Pages bu daldan yayınlar. Adres: https://ege865.github.io/alpagut/
- Klasörler: `src/pages/index.astro` (tek sayfa), `src/components/`, `src/data/site.ts` (bütün metinler), `src/styles/global.css` (token'lar), `src/scripts/motion.ts`, `scripts/prepare-assets.mjs`, `src/assets/raw/` (takımın verdiği görseller)
- Tasarım kaydı: `DESIGN.md`, ürün bilgisi: `PRODUCT.md`

## Değişmeyecek kararlar

- Uçağın teknik ölçüleri sitede yayınlanmaz.
- Sayfa dört bölüm: hero, hakkımızda, rol dağılımı (gökyüzü görseli üzerinde metin, kart yok), sponsorluk. Hakkımızda, rol ve sponsorluk aynı yapışık gökyüzünü paylaşır; Lenis ile yumuşak kaydırma. Uydurma isim, sonuç veya sponsor yazılmaz.
- İletişim: alpagutiha@gmail.com
- Renkler beyaz, kobalt (#003CB3), lacivert. Hero, takımın kartal ve dağ görselidir.
