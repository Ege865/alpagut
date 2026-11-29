// Sitenin bütün metinleri ve bilgileri burada. Takım bu dosyayı düzenleyerek
// siteyi günceller; tasarım dosyalarına dokunmak gerekmez.

export const contact = {
  email: 'alpagutiha@gmail.com',
};

export const nav = [
  { href: '#ekip', label: 'Ekip' },
  { href: '#destek', label: 'Sponsorluk' },
];

export const sponsorMail = `mailto:${contact.email}?subject=${encodeURIComponent('Alpagut İHA sponsorluk')}`;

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
