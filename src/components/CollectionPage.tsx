import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { jewellery } from '../data/jewellery';
import { useLanguage } from '../contexts/LanguageContext';
import { CoverflowCarousel } from './ui/coverflow-carousel';
import WhatsAppLink from './WhatsAppLink';
import '../styles/collection.css';

export default function CollectionPage() {
  const { lang, tr } = useLanguage();
  const [selected, setSelected] = useState(0);
  const item = jewellery[selected];

  const slides = jewellery.map((entry) => {
    const title = lang === 'en' ? entry.nameEn : entry.name;
    const subtitle = lang === 'en' ? entry.detailEn : entry.detail;
    return {
      id: entry.id,
      src: `/images/collection/${entry.id}.webp`,
      alt: tr(`Rekaan ${entry.name.toLowerCase()} dengan pencahayaan studio hangat`, `${entry.nameEn} design in warm studio lighting`),
      title,
      subtitle,
    };
  });

  const inspirationStories = [
    {
      id: 'harian',
      tag: tr('INSPIRASI GAYA · HARIAN', 'STYLE INSPIRATION · DAILY WEAR'),
      title: tr('Ringkas dari pagi ke malam', 'Effortless from morning to evening'),
      description: tr(
        'Padankan cincin jalinan halus bersama rantai sauh atau stud minimalis untuk gaya kemas yang selesa dipakai setiap hari.',
        'Pair a delicate woven ring with an anchor chain or minimalist studs for a refined everyday look.',
      ),
      image: '/images/inspiration/daily-rings.jpg',
      alt: tr('Inspirasi pemakaian harian dengan susunan cincin emas 916 pada jari', 'Daily wear inspiration featuring stacked 916 gold rings'),
      cta: tr('Terokai pilihan harian di Katalog', 'Explore daily pieces in Catalogue'),
      href: '/katalog/',
    },
    {
      id: 'majlis',
      tag: tr('INSPIRASI GAYA · MAJLIS & RAYA', 'STYLE INSPIRATION · OCCASIONS & FESTIVE'),
      title: tr('Seri berlapis untuk hari istimewa', 'Layered radiance for milestone celebrations'),
      description: tr(
        'Gabungkan bangle bertekstur, gelang bertaut dan rantai pintal untuk menaikkan seri persalinan majlis, pertunangan atau Aidilfitri.',
        'Layer textured bangles, interlinked bracelets and twisted chains to elevate wedding, engagement or festive ensembles.',
      ),
      image: '/images/editorial/hero-worn-gold.webp',
      alt: tr('Visual editorial wanita berhijab menggayakan bangle, gelang dan cincin emas 916', 'Editorial visual of a hijabi woman styled with 916 gold bangles and rings'),
      cta: tr('Lihat semua rekaan di Katalog', 'View all designs in Catalogue'),
      href: '/katalog/',
    },
    {
      id: 'hadiah',
      tag: tr('INSPIRASI GAYA · HADIAH', 'STYLE INSPIRATION · GIFTING'),
      title: tr('Tanda ingatan yang kekal bermakna', 'Keepsakes that carry lasting meaning'),
      description: tr(
        'Loket berukir, subang stud simpul atau cincin permata bunga sering dipilih sebagai hadiah buat ibu, pasangan atau diri sendiri.',
        'Engraved pendants, knot stud earrings and floral rings are cherished gifts for mothers, partners or yourself.',
      ),
      image: '/images/inspiration/gift-set.jpg',
      alt: tr('Inspirasi set hadiah barang kemas emas 916 tersusun dalam kotak baldu', '916 gold jewellery gift set arranged in a velvet box'),
      cta: tr('Cari idea hadiah di Katalog', 'Find gift ideas in Catalogue'),
      href: '/katalog/',
    },
  ] as const;

  const discoveryTips = [
    {
      num: '01',
      title: tr('Mulakan dengan satu tumpuan', 'Start with one focal piece'),
      body: tr(
        'Pilih satu rekaan utama seperti bangle pintal atau loket kerawang, kemudian imbangkan dengan rantai atau cincin yang lebih halus.',
        'Choose a signature hero piece such as a twisted bangle or filigree pendant, then balance it with finer chains or rings.',
      ),
    },
    {
      num: '02',
      title: tr('Utamakan keselesaan saiz & panjang', 'Prioritise comfortable sizing & length'),
      body: tr(
        'Panjang rantai dan bukaan gelang memberi rasa berbeza di badan. Rujuk kod rekaan di Katalog sebelum semak saiz di WhatsApp.',
        'Chain lengths and bangle openings wear differently on everyone. Reference the design code in our Catalogue before confirming your size on WhatsApp.',
      ),
    },
    {
      num: '03',
      title: tr('Beza visual inspirasi & stok kaunter', 'Inspiration visuals vs live store stock'),
      body: tr(
        'Halaman ini memaparkan idea gaya dan kategori utama. Untuk senarai rekaan individu terkini, buka Katalog atau hubungi kaunter.',
        'This page highlights styling ideas and core categories. For individual designs currently in stock, browse our Catalogue or message our counter.',
      ),
    },
  ] as const;

  const itemName = lang === 'en' ? item.nameEn : item.name;
  const itemDesign = lang === 'en' ? item.designEn : item.design;
  const itemDesc = lang === 'en' ? item.descriptionEn : item.description;

  const goldFilms = [
    {
      id: 'cincin',
      src: '/videos/koleksi/cincin.mp4',
      poster: '/images/collection/rings.webp',
      badge: tr('CINCIN · 916', 'RINGS · 916'),
      title: tr('Cincin Emas', 'Gold Rings'),
      caption: tr('Ukiran halus & kilauan emas tulen di jari.', 'Delicate engraving and pure gold radiance on hand.'),
      href: '/katalog/?category=rings',
    },
    {
      id: 'loket',
      src: '/videos/koleksi/loket.mp4',
      poster: '/images/collection/pendants.webp',
      badge: tr('LOKET · 916', 'PENDANTS · 916'),
      title: tr('Loket Ukir', 'Carved Pendants'),
      caption: tr('Rekaan klasik yang menjadi tumpuan di leher.', 'Timeless silhouettes crafted as a graceful focal piece.'),
      href: '/katalog/?category=pendants',
    },
    {
      id: 'rantai',
      src: '/videos/koleksi/rantai.mp4',
      poster: '/images/collection/necklaces.webp',
      badge: tr('RANTAI · 916', 'NECKLACES · 916'),
      title: tr('Rantai Leher', 'Gold Necklaces'),
      caption: tr('Jalinan kemas yang selesa dipakai sepanjang hari.', 'Refined links balanced for effortless all-day wear.'),
      href: '/katalog/?category=necklaces',
    },
    {
      id: 'subang',
      src: '/videos/koleksi/subang.mp4',
      poster: '/images/collection/earrings.webp',
      badge: tr('SUBANG · 916', 'EARRINGS · 916'),
      title: tr('Subang Emas', 'Gold Earrings'),
      caption: tr('Sentuhan seri lembut untuk harian dan majlis.', 'Luminous finishing touches for everyday and occasions.'),
      href: '/katalog/?category=earrings',
    },
  ] as const;

  return (
    <div className="collection-page">
      <header className="collection-heading container">
        <div className="collection-topline">
          <a href="/">
            <ArrowLeft size={14} /> {tr('Utama', 'Home')}
          </a>
          <span>{tr('HASANAH GOLD / ART OF GOLD', 'HASANAH GOLD / THE ART OF GOLD')}</span>
          <span>{tr('08 KATEGORI', '08 CATEGORIES')}</span>
        </div>
        <h1 className="sr-only">{tr('Art of Gold · Hasanah Gold', 'The Art of Gold · Hasanah Gold')}</h1>
      </header>

      <section className="collection-gallery" aria-label={tr('Pilihan barang kemas', 'Jewellery selection')} data-reveal>
        <CoverflowCarousel
          slides={slides}
          onSelect={setSelected}
          cardWidth="clamp(240px, 29vw, 400px)"
          rotate={44}
          depth={0.6}
          gap={0.08}
          fade={0.12}
          showCaption
          showPagination
          showNavigation
          label={tr('Art of Gold · Lapan pilihan emas', 'The Art of Gold · Eight gold selections')}
        />
        <noscript>
          <div className="collection-noscript">
            {jewellery.map((product) => (
              <WhatsAppLink code={product.code} subject={lang === 'en' ? product.nameEn : product.name} key={product.id}>
                {lang === 'en' ? product.nameEn : product.name}
              </WhatsAppLink>
            ))}
          </div>
        </noscript>
        <div className="collection-selection container" data-reveal>
          <span className="collection-counter" aria-live="polite">
            {String(selected + 1).padStart(2, '0')}
            <span> / 08</span>
          </span>
          <div className="collection-selection-copy">
            <p className="eyebrow">
              {tr('Kod rujukan', 'Reference code')} {item.code} · {item.english} / {itemDesign}
            </p>
            <p>{itemDesc}</p>
          </div>
          <div className="collection-selection-actions">
            <WhatsAppLink className="button collection-enquire" code={item.code} subject={itemName}>
              {tr(`Tanya stok & harga (${item.code})`, `Check stock & price (${item.code})`)}
            </WhatsAppLink>
            <a className="button button-outline collection-catalogue-btn" href="/katalog/">
              {tr('Buka Katalog', 'Open Catalogue')} <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="collection-films container" aria-labelledby="films-heading" data-reveal>
        <div className="collection-section-head">
          <div>
            <p className="eyebrow">{tr('Filem Pendek · Art of Gold', 'Short Films · The Art of Gold')}</p>
            <h2 id="films-heading">{tr('Kilauan emas 916 dalam setiap gerak', '916 gold craftsmanship in motion')}</h2>
          </div>
          <p className="collection-section-note">
            {tr(
              'Lihat perincian cincin, loket, rantai dan subang secara lebih dekat sebelum memilih di Katalog.',
              'Experience the finer details of our rings, pendants, necklaces and earrings up close.',
            )}
          </p>
        </div>
        <div className="collection-films-grid">
          {goldFilms.map((film) => (
            <article className="collection-film-card" key={film.id}>
              <div className="collection-film-media">
                <video
                  src={film.src}
                  poster={film.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={film.title}
                />
                <span>{film.badge}</span>
              </div>
              <div className="collection-film-body">
                <h3>{film.title}</h3>
                <p>{film.caption}</p>
                <a className="collection-film-link" href={film.href}>
                  {tr('Lihat di Katalog', 'View in Catalogue')} <ArrowRight size={13} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="collection-inspiration container" aria-labelledby="inspiration-heading" data-reveal>
        <div className="collection-section-head">
          <div>
            <p className="eyebrow">{tr('Inspirasi & Gaya Pemakaian', 'Styling & Wear Inspiration')}</p>
            <h2 id="inspiration-heading">{tr('Temui gaya yang serasi dengan acara anda', 'Discover styles tailored to every occasion')}</h2>
          </div>
          <p className="collection-section-note">
            {tr(
              'Foto inspirasi gaya untuk membantu anda membayangkan padanan sebelum memilih rekaan di Katalog.',
              'Styling visuals to help you envision pairings before selecting your design in the Catalogue.',
            )}
          </p>
        </div>
        <div className="collection-story-grid">
          {inspirationStories.map((story) => (
            <article className="collection-story-card" key={story.id}>
              <div className="collection-story-media">
                <img src={story.image} alt={story.alt} width="900" height="900" loading="lazy" />
                <span>{story.tag}</span>
              </div>
              <div className="collection-story-body">
                <h3>{story.title}</h3>
                <p>{story.description}</p>
                <a className="button button-outline collection-story-btn" href={story.href}>
                  {story.cta} <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="collection-guide container" aria-labelledby="discovery-guide-heading" data-reveal>
        <div className="collection-guide-head">
          <p className="eyebrow">{tr('Panduan Discovery', 'Discovery Guide')}</p>
          <h2 id="discovery-guide-heading">{tr('Cara mudah memilih sebelum ke butik', 'How to choose with ease before visiting')}</h2>
        </div>
        <div className="collection-guide-grid">
          {discoveryTips.map((tip) => (
            <article className="collection-guide-item" key={tip.num}>
              <span>{tip.num}</span>
              <h3>{tip.title}</h3>
              <p>{tip.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="collection-visit container">
        <div className="collection-editorial-photo" data-reveal>
          <img
            src="/images/collection/bangles.webp"
            alt={tr('Perincian ukiran pada rekaan bangle emas', 'Engraved detailing on a 916 gold bangle')}
            width="1024"
            height="1024"
            loading="lazy"
          />
          <span>{tr('PERINCIAN HALUS', 'FINE CRAFTSMANSHIP')}</span>
        </div>
        <div className="collection-visit-copy" data-reveal>
          <p className="eyebrow">Hasanah Gold · Panji Curve</p>
          <h2>
            <span data-text-reveal>{tr('Yang indah dipandang.', 'Beautiful to behold.')} </span>
            <span data-text-reveal>
              <em>{tr('Lebih indah dicuba.', 'Even better worn.')}</em>
            </span>
          </h2>
          <p>
            {tr(
              'Rasa beratnya di tangan, cari saiz yang selesa di jari. Singgah ke kedai untuk memilih barang kemas bersama kami.',
              'Feel the weight in your hand and find the most comfortable fit. Visit our boutique to explore our pieces in person.',
            )}
          </p>
          <div className="collection-visit-actions">
            <a className="button collection-visit-btn" href="/katalog/">
              {tr('Terokai Katalog Penuh', 'Explore Full Catalogue')} <ArrowRight size={14} aria-hidden="true" />
            </a>
            <a className="button button-outline collection-visit-btn" href="/#visit">
              {tr('Temui kami di Kuala Terengganu', 'Visit us in Kuala Terengganu')}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
