# Alpagut İHA sitesi

Üst klasördeki genel tasarım kuralları (AI slop yasağı, Fontshare, GSAP, slop kontrolü) burada da geçerli.

## Proje bilgileri

- Framework: Astro 7 (statik çıktı) + Tailwind CSS 4 (`@tailwindcss/vite`) + GSAP 3.15 (ScrollTrigger)
- Fontlar: Fontshare'den indirilip `public/fonts` içinden sunulur: Panchang 500/700 + General Sans 400/500/600 (ziyaretçi verisi font sunucusuna gitmez)
- Geliştirme: `npm run dev` (port 4321), build: `npm run build`, görsel hazırlama: `npm run assets`
- Yayın: `npm run deploy` (scripts/deploy.sh) build alıp `gh-pages` dalına gönderir; GitHub Pages bu daldan yayınlar. Adres: https://ege865.github.io/alpagut/
- Klasörler: `src/pages/index.astro` (tek sayfa), `src/components/`, `src/data/site.ts` (bütün metinler), `src/styles/global.css` (token'lar), `src/scripts/motion.ts`, `scripts/prepare-assets.mjs`, `src/assets/raw/` (takımın verdiği görseller)
- Tasarım kaydı: `DESIGN.md`, ürün bilgisi: `PRODUCT.md`
- Tanıtım videosu: `video/` (`npm run render`, çıktı `video/out/`, ayrıntı `video/README.md`)

## Değişmeyecek kararlar

- Uçağın teknik ölçüleri sitede yayınlanmaz.
- Sayfa dört bölüm: hero, hakkımızda, rol dağılımı (gökyüzü görseli üzerinde metin, kart yok), sponsorluk. Hakkımızda, rol ve sponsorluk aynı yapışık gökyüzünü paylaşır; Lenis ile yumuşak kaydırma. Uydurma isim, sonuç veya sponsor yazılmaz.
- İletişim: alpagutiha@gmail.com
- Renkler beyaz, kobalt (#003CB3), lacivert. Hero, takımın sadeleştirilmiş tasarımıdır (src/assets/raw/hero-v2.webp): sisli dağlar, sağda logo, solda "Geleceğin Kanatlarında". Kartal görseli yalnızca tanıtım videosunda kullanılır.
