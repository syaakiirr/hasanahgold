import { ArrowLeft, ArrowUpRight, MapPin, Clock, Phone, Mail, Share2 } from 'lucide-react';
import { business, mapsUrl } from '../data/business';
import { useLanguage } from '../contexts/LanguageContext';
import WhatsAppLink from './WhatsAppLink';
import '../styles/collection.css';

export default function AboutPage() {
  const { lang, tr } = useLanguage();

  const values = [
    {
      num: '01',
      title: tr('Ketulenan Emas 916', 'Certified 916 Gold Purity'),
      body: tr(
        'Semua barang kemas di sini adalah emas 916 (22 karat). Anda boleh semak cop ketulenan dan timbang sendiri beratnya terus di kaunter bersama staf kami.',
        'Every piece in our boutique is genuine 916 (22K) gold. You can inspect the hallmark stamp and weigh your piece directly at our counter with our team.',
      ),
    },
    {
      num: '02',
      title: tr('Layanan Peribadi', 'Personal Consultation'),
      body: tr(
        'Anda bebas mencuba, membandingkan rekaan dan mendapatkan panduan saiz di kaunter kami. Ambil masa anda untuk memilih tanpa sebarang paksaan.',
        'Take your time to try on pieces, compare designs and get sizing guidance at our counter — completely unhurried and pressure-free.',
      ),
    },
    {
      num: '03',
      title: tr('Rekaan Harian & Majlis', 'Everyday & Occasion Pieces'),
      body: tr(
        'Sama ada untuk dipakai ke pejabat, hadiah ulang tahun atau hantaran majlis, kami ada pilihan daripada cincin belah rotan yang ringkas hingga rantai sauh dan loket ukir.',
        'Whether for daily office wear, anniversary gifts or wedding hantaran, our range spans classic everyday bands to anchor chains and filigree pendants.',
      ),
    },
  ];

  const steps = [
    {
      num: '01',
      title: tr('Cuba & Padankan di Kaunter', 'Try & Match at the Counter'),
      body: tr(
        'Rasai berat dan keselesaan saiz cincin, gelang atau rantai secara langsung sebelum membuat pilihan.',
        'Feel the weight and comfort of each ring, bracelet or necklace firsthand before deciding.',
      ),
    },
    {
      num: '02',
      title: tr('Semak Berat, Ketulenan & Harga', 'Verify Weight, Purity & Price'),
      body: tr(
        'Maklumat berat, ketulenan emas dan harga semasa disahkan terus bersama staf di kaunter atau WhatsApp.',
        'Exact weight, 916 purity and current gold pricing are confirmed transparently at our counter or on WhatsApp.',
      ),
    },
    {
      num: '03',
      title: tr('Pertanyaan Awal Sebelum Berkunjung', 'Check Stock Before Visiting'),
      body: tr(
        'Sebut kod rujukan dari katalog atau hantarkan gambar rekaan di WhatsApp untuk semak stok sebelum datang.',
        'Share a reference code from our catalogue or send a photo on WhatsApp to confirm availability before dropping by.',
      ),
    },
  ];

  return (
    <div className="collection-page about-page">
      <header className="about-header container">
        <div className="collection-topline">
          <a href="/"><ArrowLeft size={14} /> {tr('Utama', 'Home')}</a>
          <span>{tr('HASANAH GOLD / TENTANG KAMI', 'HASANAH GOLD / ABOUT US')}</span>
          <span>KUALA TERENGGANU</span>
        </div>
      </header>

      <section className="about-hero container" aria-label={tr('Pengenalan Hasanah Gold', 'Introduction to Hasanah Gold')}>
        <div className="about-hero-copy" data-reveal>
          <p className="eyebrow">Panji Curve · Kuala Terengganu</p>
          <h1>
            <span data-text-reveal>{tr('Keindahan Emas,', 'The Beauty of Gold,')}</span>
            <span data-text-reveal><em>{tr('Keanggunan Anda.', 'Your Elegance.')}</em></span>
          </h1>
          <p className="about-hero-lede">
            {tr(
              'Butik barang kemas emas 916 di Kuala Terengganu. Anda boleh datang sendiri ke kaunter untuk melihat, mencuba dan memilih rekaan harian mahupun untuk majlis.',
              'A 916 gold jewellery boutique in Kuala Terengganu. Visit our counter in person to view, try on and choose pieces for everyday wear or special celebrations.',
            )}
          </p>
        </div>
        <div className="about-hero-visual" data-reveal>
          <img
            src="/images/editorial/hero-worn-gold.webp"
            alt={tr('Detail perhiasan emas 22 karat pada tangan', '22-karat gold jewellery worn on the wrist and hand')}
            width="1024"
            height="1024"
            loading="eager"
          />
          <span>{tr('EMAS 916 · 22 KARAT', '916 GOLD · 22 KARAT')}</span>
        </div>
      </section>

      <section className="about-story container" aria-labelledby="about-story-heading">
        <div className="about-story-photo" data-reveal>
          <img
            src="/images/editorial/contact-consultation.jpg"
            alt={tr('Suasana konsultasi di butik Hasanah Gold', 'Consultation counter at Hasanah Gold boutique')}
            width="1024"
            height="1024"
            loading="lazy"
          />
          <span>{tr('BUTIK KAMI', 'OUR BOUTIQUE')}</span>
        </div>
        <div className="about-story-copy" data-reveal>
          <p className="eyebrow">{tr('Kisah Kami', 'Our Story')}</p>
          <h2 id="about-story-heading">
            <span data-text-reveal>{tr('Bermula dari kecintaan', 'Born from a passion')}</span>
            <span data-text-reveal><em>{tr('terhadap emas tulen.', 'for pure 916 gold.')}</em></span>
          </h2>
          <p>
            {tr(
              'Di butik kami di Panji Curve, Kuala Terengganu, kami menyediakan barang kemas emas 916 yang selesa dipakai setiap hari mahupun untuk majlis istimewa. Koleksi kami menggabungkan rekaan tradisional dan gaya moden agar mudah dipadankan.',
              'At our boutique in Panji Curve, Kuala Terengganu, we curate 916 gold jewellery designed for both daily comfort and milestone occasions — blending traditional Malaysian craftsmanship with modern silhouettes.',
            )}
          </p>
          <p>
            {tr(
              'Dari cincin belah rotan yang ringkas hingga rantai sauh halus dan loket ukir, setiap barang dipilih untuk dipakai lama serta mudah dijadikan hadiah atau simpanan keluarga.',
              'From understated everyday rings to fine anchor chains and filigree pendants, every piece is chosen to last for generations as a cherished gift or family heirloom.',
            )}
          </p>
        </div>
      </section>

      <section className="about-values container" aria-labelledby="about-values-heading">
        <div className="about-values-head">
          <div>
            <p className="eyebrow">{tr('Nilai Kami', 'Our Values')}</p>
            <h2 id="about-values-heading">
              <span data-text-reveal>{tr('Janji Kami,', 'Our Commitment')} </span>
              <span data-text-reveal><em>{tr('Kepuasan Anda.', 'to You.')}</em></span>
            </h2>
          </div>
          <p className="about-values-note">
            {tr('Perkara yang kami pegang setiap hari di kaunter.', 'The standards we uphold every day at our counter.')}
          </p>
        </div>
        <div className="about-values-grid">
          {values.map((v) => (
            <article className="about-value-card" key={v.num} data-reveal>
              <span>{v.num}</span>
              <h3>{v.title}</h3>
              <p>{v.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-boutique container" aria-label={tr('Maklumat butik Hasanah Gold', 'Hasanah Gold boutique details')}>
        <div className="about-boutique-map" data-reveal>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
            <img
              src="/images/location/location-hasanah-gold.png"
              alt={tr('Peta lokasi Hasanah Gold di Panji Curve, Jalan Panji Alam, Kuala Terengganu', 'Location map of Hasanah Gold at Panji Curve, Jalan Panji Alam, Kuala Terengganu')}
              width="1209"
              height="832"
              loading="lazy"
            />
            <span className="about-map-pill">{tr('Buka Google Maps', 'Open Google Maps')} <ArrowUpRight size={13} /></span>
          </a>
        </div>

        <div className="about-boutique-info" data-reveal>
          <p className="eyebrow">{tr('Butik Kami', 'Our Boutique')}</p>
          <h2>
            <span data-text-reveal>{tr('Hayati Keindahannya', 'Experience the Beauty')} </span>
            <span data-text-reveal><em>{tr('Secara Dekat.', 'in Person.')}</em></span>
          </h2>

          <ul className="about-contact-list">
            <li>
              <MapPin size={15} aria-hidden="true" />
              <div>
                <strong>{tr('Alamat', 'Address')}</strong>
                <address>{business.address}</address>
              </div>
            </li>
            <li>
              <Clock size={15} aria-hidden="true" />
              <div>
                <strong>{tr('Waktu Operasi', 'Opening Hours')}</strong>
                <span>{lang === 'en' ? business.hoursEn : business.hours}</span>
              </div>
            </li>
            <li>
              <Phone size={15} aria-hidden="true" />
              <div>
                <strong>{tr('Telefon', 'Phone')}</strong>
                <a href={`tel:${business.telephone}`}>{business.phone}</a>
              </div>
            </li>
            <li>
              <Mail size={15} aria-hidden="true" />
              <div>
                <strong>{tr('Emel', 'Email')}</strong>
                <a href={`mailto:${business.email}`}>{business.email}</a>
              </div>
            </li>
            <li>
              <Share2 size={15} aria-hidden="true" />
              <div>
                <strong>{tr('Sosial', 'Social')}</strong>
                <span className="about-socials">
                  <a href={business.socials.instagram ?? undefined} target="_blank" rel="noopener noreferrer">Instagram</a>
                  <span aria-hidden="true">·</span>
                  <a href={business.socials.tiktok ?? undefined} target="_blank" rel="noopener noreferrer">TikTok</a>
                </span>
              </div>
            </li>
          </ul>

          <div className="about-actions">
            <WhatsAppLink className="about-btn-primary">{tr('Tanya di WhatsApp', 'Enquire on WhatsApp')}</WhatsAppLink>
            <a className="about-btn-secondary" href={mapsUrl} target="_blank" rel="noopener noreferrer">
              {tr('Arah ke kedai', 'Get directions')} <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </section>

      <section className="about-experience container" aria-labelledby="about-experience-heading">
        <div className="about-experience-head" data-reveal>
          <div>
            <p className="eyebrow">{tr('Pengalaman di Butik', 'In-Store Experience')}</p>
            <h2 id="about-experience-heading">
              <span data-text-reveal>{tr('Pengalaman Istimewa', 'The Hasanah Gold')} </span>
              <span data-text-reveal><em>{tr('Bersama Hasanah Gold.', 'Experience.')}</em></span>
            </h2>
          </div>
          <p className="about-experience-note">
            {tr('Tiga cara mudah sebelum dan semasa anda singgah ke kedai.', 'Three simple steps before and during your boutique visit.')}
          </p>
        </div>
        <div className="about-experience-grid">
          {steps.map((s) => (
            <article className="about-step-card" key={s.num} data-reveal>
              <span className="about-step-num">{s.num}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-cta" data-reveal>
        <div className="about-cta-inner container">
          <img
            src="/images/logo/hasanah-gold-logo.jpg"
            alt={tr('Logo Hasanah Gold', 'Hasanah Gold Logo')}
            className="about-cta-mark"
            width="56"
            height="56"
          />
          <h2>
            <span data-text-reveal>{tr('Singgah atau', 'Visit us or')} </span>
            <span data-text-reveal><em>{tr('tanya kami dahulu.', 'enquire first.')}</em></span>
          </h2>
          <p>
            {tr(
              'Nak semak harga emas semasa, stok rekaan tertentu atau saiz yang ada? Terus mesej kami di WhatsApp atau singgah ke butik di Panji Curve, Kuala Terengganu.',
              'Want to check today’s gold rate, live stock for a specific design or available sizes? Message us on WhatsApp or visit our boutique at Panji Curve, Kuala Terengganu.',
            )}
          </p>
          <div className="about-cta-actions">
            <WhatsAppLink className="about-btn-primary">{tr('Hubungi di WhatsApp', 'Contact on WhatsApp')}</WhatsAppLink>
            <a className="about-btn-secondary" href="/koleksi/">
              {tr('Lihat Koleksi', 'View Collections')} <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
