# Alpagut İHA Takımı web sitesi

## Çalıştırma

```bash
npm install
npm run dev
```

Site http://localhost:4321 adresinde açılır.

## Metinleri değiştirmek

Bütün yazılar `src/data/site.ts` dosyasında: hakkımızda (`about`), rol dağılımı (`roles`), sponsorluk maddeleri (`support`) ve iletişim e-postası.

## Yeni görsel

Takımın verdiği görseller `src/assets/raw/` içinde. Logoyu ya da fotoğrafları değiştirirseniz `npm run assets` çalıştırın: logo yeniden vektöre çevrilir, fotoğraflardaki gömülü yazılar temizlenir.

## Yayınlama

Site GitHub Pages'te `gh-pages` dalından yayınlanır: https://ege865.github.io/alpagut/

Değişiklikten sonra:

```bash
git add -A && git commit -m "Açıklama" && git push
npm run deploy
```

`npm run deploy` siteyi build edip `gh-pages` dalına gönderir; birkaç dakika içinde canlıya çıkar.
