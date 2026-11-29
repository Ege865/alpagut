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

## Alan adı (domain) bağlama

1. `public/CNAME` dosyası oluşturup içine yalnızca alan adını yazın (ör. `alpagutiha.com`).
2. Alan adını aldığınız yerin DNS ayarlarına şu kayıtları ekleyin:
   - `@` için A kayıtları: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `@` için AAAA kayıtları: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `www` için CNAME kaydı: `ege865.github.io`
3. `npm run deploy` çalıştırın. Site alan adının köküne göre build edilir.
4. GitHub'da depo → Settings → Pages: alan adını yazın, DNS doğrulanınca **Enforce HTTPS**'i açın.
5. Hesap → Settings → Pages → **Verified domains** bölümünden alan adını doğrulayın (alan adının başkası tarafından ele geçirilmesini önler).

Güvenlik ve yasal notlar: `GUVENLIK-VE-HUKUK.md`. Gizlilik metni: `src/pages/gizlilik/index.astro`.
