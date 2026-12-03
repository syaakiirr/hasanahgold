import type { Language } from '../contexts/LanguageContext';

export const business = {
  name: 'Hasanah Gold',
  tagline: 'Keindahan Emas, Keanggunan Anda.',
  taglineEn: 'The Beauty of Gold, Your Elegance.',
  address: 'Lot 11-A & 12-A, Panji Curve, Jalan Panji Alam, 21100 Kuala Terengganu, Terengganu, Malaysia',
  phone: '019-9089888',
  telephone: '+60199089888',
  whatsapp: '60199089888',
  email: 'hasanahgold78@gmail.com',
  hours: '9:00 pagi – 5:00 petang (9 AM – 5 PM)',
  hoursEn: '9:00 AM – 5:00 PM Daily',
  generalMessage: 'Hai Hasanah Gold, boleh saya tahu koleksi emas yang ada di kedai?',
  generalMessageEn: 'Hi Hasanah Gold, could you share the gold collections currently available in store?',
  socials: {
    instagram: 'https://www.instagram.com/hasanahgold78/',
    tiktok: 'https://www.tiktok.com/@hasanahgold78',
    facebook: null as string | null,
  },
};

export function whatsappUrl(subject?: string, code?: string, lang: Language = 'bm') {
  const message =
    lang === 'en'
      ? code
        ? `Hello Hasanah Gold, I would like to enquire about ${code}${subject ? ` (${subject})` : ''}. Could you share actual photos, weight, purity, stock availability and the latest price?`
        : subject
          ? `Hi Hasanah Gold, I am interested in ${subject} after viewing the inspiration gallery on your website. Could you share available photos, collection details and current store prices?`
          : business.generalMessageEn
      : code
        ? `Assalam Hasanah Gold, saya nak bertanya tentang produk ${code}${subject ? ` (${subject})` : ''}. Boleh kongsikan gambar sebenar, berat, ketulenan, ketersediaan stok dan harga terkini?`
        : subject
          ? `Hai Hasanah Gold, saya berminat dengan ${subject} selepas melihat gambar inspirasi di laman web. Boleh kongsikan gambar dan maklumat koleksi serta harga terkini di kedai?`
          : business.generalMessage;
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${business.name}, ${business.address}`)}`;

export const navigation = [
  ['home', 'Utama'], ['collections', 'Art of Gold'], ['catalogue', 'Katalog'], ['about', 'Tentang kami'],
  ['contact', 'Hubungi'],
] as const;

export const navigationEn = [
  ['home', 'Home'], ['collections', 'The Art of Gold'], ['catalogue', 'Catalogue'], ['about', 'About Us'],
  ['contact', 'Contact'],
] as const;

export function getNavigation(lang: Language) {
  return lang === 'en' ? navigationEn : navigation;
}

export const navigationHref = (id: string) => id === 'collections' ? '/koleksi/' : id === 'catalogue' ? '/katalog/' : id === 'about' ? '/tentang/' : `/#${id}`;
