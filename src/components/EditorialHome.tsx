import GalleryGrid from './GalleryGrid';
import { Plus } from 'lucide-react';
import { business } from '../data/business';
import { useLanguage } from '../contexts/LanguageContext';
import JewelleryImage from './JewelleryImage';
import WhatsAppLink from './WhatsAppLink';
import FeaturedProducts from './FeaturedProducts';
import { BrandIntroSection, WhyChooseUsSection, StoreVisitSection, SocialGallerySection, ContactCTASection } from './PageSections';
import '../styles/editorial-home.css';

export default function EditorialHome() {
  const { tr } = useLanguage();

  const questions = [
    [
      tr('Bagaimana nak semak stok dan harga?', 'How do I check stock and current prices?'),
      tr(
        'Mesej kami di WhatsApp dengan kategori atau rekaan yang anda suka. Kami akan kongsi gambar terkini, berat, ketulenan dan harga sebelum anda membuat pilihan.',
        'Message us on WhatsApp with the category or design you like. We will share actual photos, weight, purity and pricing before you decide.',
      ),
    ],
    [
      tr('Bagaimana ketulenan dan berat emas disahkan?', 'How are gold purity and weight verified?'),
      tr(
        'Setiap rekaan emas 916 disahkan ketulenan dan ditimbang terus di kaunter kami sebelum pembelian, dan anda boleh bertanya maklumat ini terlebih dahulu di WhatsApp.',
        'Every 916 gold piece is purity-stamped and weighed right at our counter before purchase, and you may also ask for exact specs on WhatsApp beforehand.',
      ),
    ],
    [
      tr('Macam mana nak pilih saiz yang sesuai?', 'How do I choose the right size?'),
      tr(
        'Beritahu kami sama ada anda mencari cincin, gelang atau rantai. Anda boleh bertanya tentang pilihan ukuran, kemudian singgah ke kedai untuk mencuba sendiri.',
        'Let us know whether you are looking for a ring, bracelet or necklace. Ask us about sizing options first, then drop by our boutique to try them on in person.',
      ),
    ],
    [
      tr('Di mana kedai dan bila boleh datang?', 'Where is the boutique and when can I visit?'),
      tr(
        `${business.address}. Waktu operasi: ${business.hours}. Hubungi ${business.phone} jika ingin membuat pengesahan sebelum berkunjung.`,
        `${business.address}. Opening hours: ${business.hoursEn}. Call or WhatsApp ${business.phone} if you would like to confirm before visiting.`,
      ),
    ],
  ];

  return (
    <>
      <div className="editorial-home">
        <section id="home" className="ed-hero ed-container" aria-labelledby="ed-hero-title">
          <div className="ed-hero-copy">
            <p className="ed-overline" data-reveal>HASANAH GOLD · KUALA TERENGGANU</p>
            <h1 id="ed-hero-title">
              <span data-text-reveal>{tr('Untuk dipakai.', 'Made to wear.')}</span>{' '}
              <span data-text-reveal>{tr('Untuk dikenang.', 'Meant to treasure.')}</span>
            </h1>
            <p className="ed-hero-description" data-reveal>
              {tr(
                'Cincin, gelang, rantai dan subang untuk dipakai harian atau hari istimewa. Tanya stok di WhatsApp, atau datang terus ke kedai untuk mencuba.',
                'Rings, bracelets, necklaces and earrings for everyday elegance or special milestones. Check stock on WhatsApp, or visit our boutique to try them in person.',
              )}
            </p>
            <div className="ed-hero-actions" data-reveal>
              <a className="ed-button" href="/koleksi/">{tr('Lihat Art of Gold', 'Explore The Art of Gold')}</a>
              <WhatsAppLink className="ed-text-link">{tr('Tanya harga di WhatsApp', 'Enquire on WhatsApp')}</WhatsAppLink>
            </div>
          </div>
          <div className="ed-hero-art" data-reveal>
            <div className="ed-hero-portrait">
              <JewelleryImage
                src="/images/editorial/hero-worn-gold.webp"
                alt={tr('Visual editorial wanita berhijab memakai bangle, gelang dan cincin emas', 'Editorial visual of a hijabi woman wearing 916 gold bangles, bracelets and rings')}
                priority
              />
            </div>
            <a className="ed-hero-inset" href="/koleksi/#rings">
              <div>
                <JewelleryImage
                  src="/images/collection/rings.webp"
                  alt={tr('Rekaan cincin emas berjalin dengan tepi berukir', 'Woven gold ring design with engraved edge')}
                />
              </div>
              <span>{tr('Rekaan Pilihan · Cincin', 'Featured · Rings')}</span>
            </a>
            <span className="ed-art-caption">
              {tr('VISUAL EDITORIAL · INSPIRASI GAYA (BUKAN GAMBAR STOK)', 'EDITORIAL VISUAL · STYLE INSPIRATION (NOT LIVE STOCK)')}
            </span>
          </div>
        </section>
      </div>
      <FeaturedProducts />
      <WhyChooseUsSection />
      <div className="editorial-home">
        <GalleryGrid />
      </div>
      <BrandIntroSection />
      <FeaturedProducts curated />
      <StoreVisitSection />
      <SocialGallerySection />
      <div className="editorial-home">
        <section id="faq" className="ed-faq ed-container" aria-labelledby="ed-faq-title">
          <div>
            <p className="ed-overline">{tr('SEBELUM ANDA SINGGAH', 'BEFORE YOU VISIT')}</p>
            <h2 id="ed-faq-title">
              <span data-text-reveal>{tr('Nak tahu', 'Want to know')}</span>
              <span data-text-reveal>{tr('lebih lanjut?', 'more details?')}</span>
            </h2>
            <p>{tr('Kami sedia membantu di WhatsApp.', 'We are ready to assist you on WhatsApp.')}</p>
          </div>
          <div className="ed-faq-list">
            {questions.map(([question, answer], index) => (
              <details key={index} name="gold-questions">
                <summary>
                  <span className="ed-faq-number">0{index + 1}</span>
                  <span>{question}</span>
                  <Plus size={17} aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
      <ContactCTASection />
    </>
  );
}
