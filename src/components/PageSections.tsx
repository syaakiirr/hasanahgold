import { business, mapsUrl } from '../data/business';
import { collections } from '../data/products';
import { useLanguage } from '../contexts/LanguageContext';
import JewelleryImage from './JewelleryImage';
import SocialLinks from './SocialLinks';
import WhatsAppLink from './WhatsAppLink';
import BrandFilm from './BrandFilm';

export function BrandIntroSection() {
  const { tr } = useLanguage();
  return (
    <section id="about" className="brand-section container" aria-labelledby="about-title">
      <BrandFilm src="/videos/hasanah-gold-coastal-film.mp4" />
      <div className="brand-overlay" />
      <div className="brand-copy" data-reveal>
        <p className="eyebrow">{tr('Di kedai, bukan dalam gambar.', 'In person, beyond the screen.')}</p>
        <h2 id="about-title">
          {tr('Datang lihat sendiri', 'Come see it yourself')}
          <br />
          {tr('di kedai kami.', 'at our boutique.')}
        </h2>
        <p>{tr('Singgah ke Hasanah Gold di Panji Curve, Kuala Terengganu.', 'Visit Hasanah Gold at Panji Curve, Kuala Terengganu.')}</p>
        <a className="button button-light" href="#visit">{tr('Cari kedai kami', 'Find our store')}</a>
      </div>
    </section>
  );
}

export function CategoryShowcase() {
  const { lang, tr } = useLanguage();
  return (
    <section id="collections" className="section collections-section">
      <div className="container">
        <div className="section-heading" data-reveal>
          <h2>{tr('Art of Gold', 'The Art of Gold')}</h2>
          <a className="text-link" href="/koleksi/">{tr('Terokai Art of Gold', 'Explore The Art of Gold')}</a>
        </div>
        <div className="collection-grid">
          {collections.map((category) => (
            <a className="collection" key={category.id} href={`/koleksi/#${category.id}`}>
              <div className="collection-photo"><JewelleryImage src={category.image} alt={category.alt} /></div>
              <div className="collection-caption">
                <div className="collection-title"><h3>{lang === 'en' ? category.nameEn : category.name}</h3></div>
                <p>{lang === 'en' ? category.descriptionEn : category.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUsSection() {
  const { tr } = useLanguage();
  const reasons = [
    [
      tr('Lihat pilihan barang kemas', 'Browse curated gold pieces'),
      tr(
        'Cincin, gelang, rantai, loket dan subang, semuanya ada dalam katalog di laman ini.',
        'Rings, bracelets, necklaces, pendants and earrings — all organised in our digital catalogue.',
      ),
    ],
    [
      tr('Tanya kami di WhatsApp', 'Ask us on WhatsApp'),
      tr(
        'Minta gambar dan maklumat barang kemas yang ada di kedai.',
        'Request actual photos, weight and current availability directly from our boutique.',
      ),
    ],
    [
      tr('Singgah ke kedai', 'Visit the boutique'),
      tr(
        'Lihat barang kemas dengan lebih dekat di Hasanah Gold, Panji Curve.',
        'Experience every piece up close and try your fit at Hasanah Gold, Panji Curve.',
      ),
    ],
  ];
  return (
    <section className="reasons-section" aria-label={tr('Kenali Hasanah Gold', 'Discover Hasanah Gold')}>
      <div className="container reasons-list">
        {reasons.map(([title, description], index) => (
          <div key={index} data-reveal>
            <span className="reason-number">0{index + 1}</span>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function StoreVisitSection() {
  const { lang, tr } = useLanguage();
  return (
    <section id="visit" className="section visit-section">
      <div className="container visit-grid">
        <div data-reveal>
          <p className="eyebrow">{tr('Lokasi kedai', 'Store location')}</p>
          <h2>
            {tr('Singgahlah Mengunjungi Kami.', 'An Invitation to Visit.')}
            <br />
            {tr('Temui kami di Kuala Terengganu.', 'Discover us in Kuala Terengganu.')}
          </h2>
        </div>
        <div className="visit-details" data-reveal>
          <h3>Hasanah Gold · Panji Curve</h3>
          <address>{business.address}</address>
          <p>
            {tr('Waktu operasi:', 'Opening hours:')}{' '}
            <strong>{lang === 'en' ? business.hoursEn : business.hours}</strong>.{' '}
            {tr(
              `Hubungi ${business.phone} untuk pengesahan lanjut sebelum berkunjung.`,
              `Call ${business.phone} for confirmation before your visit.`,
            )}
          </p>
          <div className="visit-actions">
            <a className="button button-outline" href={mapsUrl} target="_blank" rel="noopener noreferrer">
              {tr('Buka Google Maps', 'Open Google Maps')}
            </a>
            <WhatsAppLink className="button">{tr('Tanya di WhatsApp', 'Enquire on WhatsApp')}</WhatsAppLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SocialGallerySection() {
  const { tr } = useLanguage();
  return (
    <section id="social" className="social-section">
      <div className="container social-content">
        <div>
          <h2>{tr('Ikuti kami di media sosial', 'Follow us on social media')}</h2>
          <p>@hasanahgold78</p>
        </div>
        <SocialLinks />
      </div>
    </section>
  );
}

export function ContactCTASection() {
  const { lang, tr } = useLanguage();
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-copy" data-reveal>
          <p className="eyebrow">{tr('HUBUNGI KAMI · PANJI CURVE', 'CONTACT US · PANJI CURVE')}</p>
          <h2 id="contact-title">
            {tr('Temui Kilauan', 'A Piece Worth')}{' '}
            <em>{tr('yang Menawan Hati.', 'Falling For.')}</em>
          </h2>
          <p>
            {tr(
              'Beritahu kami barang kemas yang anda cari. Kami sedia berkongsi gambar terkini, berat, ketulenan dan harga koleksi yang ada di kedai.',
              'Tell us what piece you are looking for. We are happy to share live photos, weight, purity and store pricing.',
            )}
          </p>
          <div className="contact-meta">
            <div>
              <span>{tr('WhatsApp & Telefon', 'WhatsApp & Phone')}</span>
              <a href={`tel:${business.telephone}`}>{business.phone}</a>
            </div>
            <div>
              <span>{tr('Waktu Operasi', 'Opening Hours')}</span>
              <p>{lang === 'en' ? business.hoursEn : business.hours}</p>
            </div>
            <div>
              <span>{tr('Butik', 'Boutique')}</span>
              <p>Panji Curve, Kuala Terengganu</p>
            </div>
          </div>
          <div className="contact-actions">
            <WhatsAppLink className="button contact-whatsapp-btn">{tr('Tanya di WhatsApp', 'Enquire on WhatsApp')}</WhatsAppLink>
            <a className="button button-outline" href={mapsUrl} target="_blank" rel="noopener noreferrer">
              {tr('Buka Google Maps', 'Open Google Maps')}
            </a>
          </div>
        </div>
        <div className="contact-photo">
          <JewelleryImage
            src="/images/editorial/contact-consultation.jpg"
            alt={tr('Dulang pameran barang kemas emas 916 di kaunter Hasanah Gold', '916 gold jewellery display tray at Hasanah Gold counter')}
          />
          <span className="contact-photo-caption">{tr('HASANAH GOLD · DI KAUNTER KAMI', 'HASANAH GOLD · AT OUR COUNTER')}</span>
        </div>
      </div>
    </section>
  );
}
