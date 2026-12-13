// Sitenin bütün metinleri ve bilgileri burada. Takım bu dosyayı düzenleyerek
// siteyi günceller; tasarım dosyalarına dokunmak gerekmez.

export const contact = {
  email: 'alpagutiha@gmail.com',
  school: 'Nilüfer Borsa İstanbul Fen Lisesi',
  address: 'Odunluk Mah. Erdoğan Binyücel Cad. No:33, Nilüfer / Bursa',
  parent: { name: 'NİF AR-GE', url: 'https://ege865.github.io/nifl-arge/' },
};

// Sayfa bölümleri (sağdaki ilerleme çizgisi de bunları kullanır)
export const nav = [
  { href: '#hakkimizda', label: 'Hakkımızda' },
  { href: '#ekip', label: 'Takımımız' },
  { href: '#destek', label: 'Sponsorluk' },
];
// Üst menü: bölümler ve sayfa sonundaki iletişim bilgileri
export const headerNav = [...nav, { href: '#iletisim', label: 'İletişim' }];

export const teknofest = 'https://www.teknofest.org/tr/';

export const sponsorMail = `mailto:${contact.email}?subject=${encodeURIComponent('Alpagut İHA sponsorluk')}`;

// Hakkımızda (kaynak: okul bilgisi ve takımın kendi tanıtım görseli)
export const about = {
  intro:
    "Nilüfer Borsa İstanbul Fen Lisesi öğrencileriyiz. Okulumuzun Ar-Ge birimi NİF AR-GE'ye bağlı çalışıyoruz. 2026–2027 ilk sezonumuz; TEKNOFEST Liseler Arası İHA Yarışması'na sabit kanat kategorisinde katılıyoruz.",
  unit:
    "Okul müdürümüz Mustafa Ersoy'un kurduğu ve danışman öğretmenimiz Aşır Çalışkan'ın yürüttüğü NİF AR-GE, okulumuzdaki araştırma ve teknoloji projelerini tek çatı altında topluyor. Alpagut bu çatının sabit kanatlı İHA takımı.",
  goal:
    'TEKNOFEST Liseler Arası İHA Yarışması’nda sabit kanat kategorisinin birinciliği. Bunun için sıkı çalışıyoruz.',
  steps: [
    { n: '01', title: 'Tasarla', text: 'Aracı çiziyor, hesaplarını yapıyor, raporlarını hazırlıyoruz.' },
    { n: '02', title: 'Üret ve dene', text: 'Parçaları kendimiz üretiyor, deneme uçuşlarında sınıyoruz.' },
    { n: '03', title: 'Yarış', text: 'TEKNOFEST’te sabit kanat kategorisinde uçuyoruz.' },
  ],
  close: 'Bu bizim ilk sezonumuz.',
};

// Takım rol dağılımı
export const roles = [
  {
    title: 'Tasarımcılar',
    text: 'Aracın şeklini ve ölçülerini belirler. Çizimleri Fusion 360 ile yapar. Hafiflik ve taşıma kutusuna sığma dengesini kurar.',
  },
  {
    title: 'Üretim ekibi',
    text: 'Tasarımı parçaları üretir, birleştirir ve hasarları onarır. Yük bırakma düzeneğini yapar, yarışma günü aracı kurar.',
  },
  {
    title: 'Elektronik ekibi',
    text: 'Motor, pil, kablolar ve kumanda bağlantısını kurar. Arızada aracı güvenle durduracak sistemleri hazırlar.',
  },
  {
    title: 'Yazılım ekibi',
    text: 'Otonom uçuş programını yazar. Kamerayla hedef bulma ve yük bırakma yazılımını geliştirir; uçuşu bilgisayardan izler.',
  },
  {
    title: 'Pilot',
    text: 'Aracı uçurur ve deneme uçuşlarını yapar. Otomatik uçuşta sorun olursa kumandayı devralır.',
  },
] as const;

export const support = [
  {
    name: 'Malzeme',
    text: 'Gövde ve kanat malzemesi, motor, batarya, uçuş kontrolcüsü, şifreli telemetri.',
  },
  {
    name: 'Test',
    text: 'Deneme uçuşlarında kırılan parçaların yedeği, ek batarya, test alanına ulaşım.',
  },
  {
    name: 'Hizmet',
    text: 'Lazer kesim, 3B baskı, kompozit işçiliği ya da uçuş yapabileceğimiz bir test alanı.',
  },
];
