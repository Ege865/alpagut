# Tanıtım videosu

Sitenin görselleri, fontları ve renkleriyle hazırlanmış 53 saniyelik takım tanıtım videosu.
Çıktı: `out/alpagut-tanitim.mp4` (1920×1080, 30 fps, H.264 + AAC rüzgâr sesi).

## Yeniden üretmek

```bash
cd video
npm install
npm run render
```

Google Chrome'un kurulu olması yeterli; ffmpeg gerekmez. Video Chrome'da kare kare
yakalanır ve Chrome'un kendi kodlayıcısıyla MP4'e çevrilir (yaklaşık 5 dakika sürer).

- Sessiz sürüm: `node render.mjs --silent --name alpagut-sessiz.mp4`
- Belirli saniyelerden kare almak: `node render.mjs --stills 5,16.5,36`
- Tarayıcıda canlı izlemek: `npm run preview`, sonra çıkan adresi açın

## Akış

| Saniye | Sahne |
| --- | --- |
| 0–5 | Sisli dağlar, logo ve isim belirir |
| 5–12 | Sitenin hero'su: "Geleceğin Kanatlarında" |
| 13–20 | Sis geçişi, gökyüzü; hakkımızda |
| 20–28 | NİF AR-GE, hedefimiz ve sezonun yolu (tasarla, üret ve dene, yarış) |
| 28–39 | Takım rol dağılımı, beş görev |
| 40–46 | Sis geçişi; sponsorluk: malzeme, test, hizmet |
| 46–53 | Logo, e-posta ve site adresi |

Metinler `scene.html` içinde; zamanlama aynı dosyadaki GSAP zaman çizelgesinde.
Site adresi değişirse kapanıştaki `ege865.github.io/alpagut` satırını güncelleyip yeniden üretin.
