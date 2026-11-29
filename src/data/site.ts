// Sitenin bütün metinleri ve bilgileri burada. Takım bu dosyayı düzenleyerek
// siteyi günceller; tasarım dosyalarına dokunmak gerekmez.

export const contact = {
  email: 'alpagutiha@gmail.com',
  school: 'Nilüfer Borsa İstanbul Fen Lisesi',
  address: 'Odunluk Mah. Erdoğan Binyücel Cad. No:33, Nilüfer / Bursa',
  parent: { name: 'NİF AR-GE', url: 'https://ege865.github.io/nifl-arge/' },
};

export const nav = [
  { href: '#hakkimizda', label: 'Hakkımızda' },
  { href: '#ekip', label: 'Ekip' },
  { href: '#destek', label: 'Sponsorluk' },
];

export const sponsorMail = `mailto:${contact.email}?subject=${encodeURIComponent('Alpagut İHA sponsorluk')}`;

// Hakkımızda (kaynak: DHA, 30 Ekim 2026; okul bilgisi)
export const about = {
  intro:
    "Nilüfer Borsa İstanbul Fen Lisesi öğrencileriyiz. Okulumuzun Ar-Ge birimi NİF AR-GE'ye bağlı çalışıyoruz. 2026–2027 ilk sezonumuz; TEKNOFEST Liseler Arası İHA Yarışması'na sabit kanat kategorisinde katılıyoruz.",
  unit:
    "Okul müdürümüz Mustafa Ersoy'un kurduğu NİF AR-GE; roket, su altı aracı, İHA, ekolojik okul ve TÜBİTAK projelerini tek çatı altında topluyor.",
  aurora:
    'Birimin Aurora Roket takımı TEKNOFEST 2026 Roket Yarışması’nda 1.629 takım arasında Türkiye birincisi oldu. Semrük roketi 3.350 metreye çıktı.',
  road: [
    { year: '2024', text: 'Aurora ilk yarışmasında 8. oldu' },
    { year: '2025', text: 'Roket uçuşta düştü' },
    { year: '2026', text: 'Türkiye birincisi' },
  ],
  close: 'Biz de ilk yılımızdayız.',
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
