# Güvenlik ve yasal değerlendirme

Son kontrol: 29 Kasım 2026. Bu bir hukuki görüş değildir; okul yönetiminin ve danışman öğretmenin gözden geçirmesi önerilir.

## Güvenlik

Site statiktir: sunucu kodu, veritabanı, form, üyelik ya da ödeme yoktur. Saldırı yüzeyi çok küçüktür.

| Konu | Durum |
|---|---|
| Siteye giren bağımlılıklar (GSAP, Lenis) | `npm audit --omit=dev`: 0 açık |
| Geliştirme araçları | `potrace` → `phin` orta seviye uyarı; yalnızca logo izleme betiğinde, siteye girmez |
| Üçüncü taraf istek | Yok. Fontlar `public/fonts/` içinden sunulur |
| İçerik Güvenlik Politikası (CSP) | Her sayfada; satır içi betikler build sırasında hash'lenir (`astro.config.mjs`). Dış betik, iframe, form gönderimi kapalı |
| Referrer | `strict-origin-when-cross-origin` |
| HTTPS | GitHub Pages; alan adı bağlanınca "Enforce HTTPS" açılmalı |
| Gizli bilgi | Depoda anahtar, şifre ya da token yok |
| Görsellerin yanındaki geliştirme notları (`img/*.json`) | Yayına gitmez (`scripts/deploy.sh`) |

GitHub Pages özel HTTP başlığına izin vermez; bu yüzden `X-Frame-Options`, `frame-ancestors` ve `HSTS` ayarlanamaz. Sitede tıklanarak tetiklenen bir işlem olmadığı için tıklama hırsızlığı (clickjacking) riski düşüktür. Bu başlıklar gerekirse site Cloudflare Pages ya da Netlify'a taşınabilir.

**Alan adı ele geçirme riski:** Alan adı GitHub'a yönlendirilip sonra Pages ayarından kaldırılırsa başkası o adı kendi deposuna bağlayabilir. Bunu önlemek için alan adını GitHub hesabında doğrulayın (Settings → Pages → Verified domains) ve DNS kayıtlarını silmeden Pages'ten kaldırmayın.

## Yasal yükümlülükler

**KVKK (6698):** Site ziyaretçiden veri toplamaz, çerez ya da yerel depolama kullanmaz, analiz aracı yoktur; bu yüzden çerez bildirimi gerekmez. Fontlar siteden sunulduğu için ziyaretçi IP'leri yurt dışındaki bir font hizmetine gitmez. Barındırıcı GitHub (ABD) teknik kayıt tutabilir. Sponsorların gönderdiği e-postalar kişisel veri içerir; amaç, hukuki sebep, Gmail üzerinden yurt dışında tutulma ve KVKK 11. madde hakları `/gizlilik/` sayfasında anlatılır.

**Veri sorumlusu:** Takım tüzel kişi değildir. Metinde takım ve okul birlikte geçer; resmî veri sorumlusunun okul mu (MEB) yoksa danışman öğretmen mi olacağını okul yönetimi netleştirmeli.

**5651 sayılı Kanun:** İçerik sağlayıcının tanıtıcı bilgileri (ad, okul, adres, e-posta) her sayfanın alt bilgisinde yer alır.

**Reşit olmayan üyeler:** Öğrenci adı, fotoğrafı ya da iletişim bilgisi yayımlanmıyor. Eklenecekse veli izni alınmalı.

**Okul adı:** Okul adını ve adresini kullandığımız için okul yönetiminin onayı alınmalı.

**Görseller ve markalar:** Logo ve görseller takıma ait. TEKNOFEST ve TÜBİTAK yalnızca yarışmayı belirtmek için geçer; logoları kullanılmaz. Fontshare fontları ITF Free Font License ile kendi sunucumuzdan kullanılabilir.

**Sponsorluk ve bağış:** Site para toplamaz, yalnızca iletişim kurmaya çağırır. Halktan bağış toplamak 2860 sayılı Yardım Toplama Kanunu'na tabidir; gelen destek okulun resmî kanalları (ör. Okul Aile Birliği) üzerinden alınmalı.
