export const collections = [
  { id: 'rings', name: 'Cincin', nameEn: 'Rings', english: 'Rings', description: 'Cincin untuk dipakai harian atau hari istimewa. Semak saiz dengan kami dahulu.', descriptionEn: 'Rings for daily wear or milestone moments. Check your size with us first.', image: '/images/rings.jpg', alt: 'Cincin emas 916 berukir di atas kain linen krim dan batu travertine' },
  { id: 'bracelets', name: 'Gelang', nameEn: 'Bracelets', english: 'Bracelets', description: 'Gelang lembut dan bangle keras. Ukur pergelangan dulu supaya selesa dipakai.', descriptionEn: 'Chain bracelets and solid bangles. Measure your wrist for a comfortable fit.', image: '/images/collection/bracelets.webp', alt: 'Gelang rantai emas 916 di atas batu travertine' },
  { id: 'necklaces', name: 'Rantai', nameEn: 'Necklaces', english: 'Necklaces', description: 'Panjang dan corak rantai boleh ditanya terus dengan kami.', descriptionEn: 'Ask us directly about chain lengths and link styles.', image: '/images/necklaces.jpg', alt: 'Rantai leher pintal emas 916 di atas kain sutera krim dan batu travertine' },
  { id: 'pendants', name: 'Loket', nameEn: 'Pendants', english: 'Pendants', description: 'Padankan loket dengan rantai yang ada di kedai.', descriptionEn: 'Pair a pendant with any chain available in our boutique.', image: '/images/pendants.webp', alt: 'Loket emas bermangga halus pada rantai emas' },
  { id: 'earrings', name: 'Subang', nameEn: 'Earrings', english: 'Earrings', description: 'Subang kecil untuk harian, atau berjuntai untuk majlis. Pilih sendiri di kedai.', descriptionEn: 'Dainty studs for daily wear or drops for celebrations. Choose in store.', image: '/images/earrings.jpg', alt: 'Sepasang subang juntaian emas 916 di atas batu travertine bermandi cahaya pagi' },
] as const;

export type Category = typeof collections[number]['id'];

export const products = collections.map((category) => ({
  id: `sample-${category.id}`,
  category: category.id,
  name: `Inspirasi ${category.name.toLowerCase()}`,
  nameEn: `${category.nameEn} inspiration`,
  subject: category.name,
  subjectEn: category.nameEn,
  image: category.image,
  alt: category.alt,
  isPlaceholder: true,
}));

export const inspirationProducts = [
  {
    id: 'inspiration-daily-rings',
    category: 'rings' as const,
    name: 'Gaya harian cincin emas',
    nameEn: 'Everyday gold ring styling',
    subject: 'Cincin harian',
    subjectEn: 'Everyday rings',
    image: '/images/inspiration/daily-rings.jpg',
    alt: 'Tangan memakai cincin emas 916 di bawah cahaya matahari pagi',
    isPlaceholder: false,
  },
  {
    id: 'inspiration-gift-set',
    category: 'pendants' as const,
    name: 'Set hadiah & hantaran',
    nameEn: 'Gift & hantaran sets',
    subject: 'Set hadiah emas',
    subjectEn: 'Gold gift sets',
    image: '/images/inspiration/gift-set.jpg',
    alt: 'Set cincin, subang dan rantai emas 916 dalam kotak baldu krim untuk hadiah atau hantaran',
    isPlaceholder: false,
  },
  {
    id: 'inspiration-bangle',
    category: 'bracelets' as const,
    name: 'Bangle ukiran klasik',
    nameEn: 'Classic engraved bangles',
    subject: 'Bangle emas',
    subjectEn: 'Gold bangles',
    image: '/images/collection/bangles.webp',
    alt: 'Bangle emas 916 berukir halus di atas batu travertine',
    isPlaceholder: false,
  },
  {
    id: 'inspiration-pendant',
    category: 'pendants' as const,
    name: 'Loket kerawang bunga',
    nameEn: 'Floral filigree pendants',
    subject: 'Loket emas',
    subjectEn: 'Gold pendants',
    image: '/images/collection/pendants.webp',
    alt: 'Loket emas 916 bentuk titisan kerawang bunga di atas batu travertine',
    isPlaceholder: false,
  },
  {
    id: 'inspiration-accessories',
    category: 'earrings' as const,
    name: 'Aksesori majlis istimewa',
    nameEn: 'Special occasion accessories',
    subject: 'Aksesori emas',
    subjectEn: 'Gold accessories',
    image: '/images/collection/accessories.webp',
    alt: 'Bros orkid emas 916 dengan perincian kelopak halus',
    isPlaceholder: false,
  },
];
