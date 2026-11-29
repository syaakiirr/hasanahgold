import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { jewellery } from '../data/jewellery';
import { CoverflowCarousel } from './ui/coverflow-carousel';
import WhatsAppLink from './WhatsAppLink';
import '../styles/collection.css';

const slides = jewellery.map((item) => ({
  id: item.id,
  src: `/images/collection/${item.id}.webp`,
  alt: `Rekaan ${item.name.toLowerCase()} dengan pencahayaan studio hangat`,
  title: item.name,
  subtitle: item.detail,
}));

const inspirationStories = [
  {
    id: 'harian',
    tag: 'INSPIRASI GAYA · HARIAN',
    title: 'Ringkas dari pagi ke malam',
    description:
      'Padankan cincin jalinan halus bersama rantai sauh atau stud minimalis untuk gaya kemas yang selesa dipakai setiap hari.',
    image: '/images/inspiration/daily-rings.jpg',
    alt: 'Inspirasi pemakaian harian dengan susunan cincin emas 916 pada jari',
    cta: 'Terokai pilihan harian di Katalog',
    href: '/katalog/',
  },
  {
    id: 'majlis',
    tag: 'INSPIRASI GAYA · MAJLIS & RAYA',
    title: 'Seri berlapis untuk hari istimewa',
    description:
      'Gabungkan bangle bertekstur, gelang bertaut dan rantai pintal untuk menaikkan seri persalinan majlis, pertunangan atau Aidilfitri.',
    image: '/images/editorial/hero-worn-gold.webp',
    alt: 'Visual editorial wanita berhijab menggayakan bangle, gelang dan cincin emas 916',
    cta: 'Lihat semua rekaan di Katalog',
    href: '/katalog/',
  },
  {
    id: 'hadiah',
    tag: 'INSPIRASI GAYA · HADIAH',
    title: 'Tanda ingatan yang kekal bermakna',
    description:
      'Loket berukir, subang stud simpul atau cincin permata bunga sering dipilih sebagai hadiah buat ibu, pasangan atau diri sendiri.',
    image: '/images/inspiration/gift-set.jpg',
    alt: 'Inspirasi set hadiah barang kemas emas 916 tersusun dalam kotak baldu',
    cta: 'Cari idea hadiah di Katalog',
    href: '/katalog/',
  },
] as const;

const discoveryTips = [
  {
    num: '01',
    title: 'Mulakan dengan satu tumpuan',
    body: 'Pilih satu rekaan utama seperti bangle pintal atau loket kerawang, kemudian imbangkan dengan rantai atau cincin yang lebih halus.',
  },
  {
    num: '02',
    title: 'Utamakan keselesaan saiz & panjang',
    body: 'Panjang rantai dan bukaan gelang memberi rasa berbeza di badan. Rujuk kod rekaan di Katalog sebelum semak saiz di WhatsApp.',
  },
  {
    num: '03',
    title: 'Beza visual inspirasi & stok kaunter',
    body: 'Halaman ini memaparkan idea gaya dan kategori utama. Untuk senarai rekaan individu terkini, buka Katalog atau hubungi kaunter.',
  },
] as const;

export default function CollectionPage() {
  const [selected, setSelected] = useState(0);
  const item = jewellery[selected];
  return (
    <div className="collection-page">
      <header className="collection-heading container">
        <div className="collection-topline">
          <a href="/">
            <ArrowLeft size={14} /> Utama
          </a>
          <span>HASANAH GOLD / INSPIRASI KOLEKSI</span>
          <span>08 KATEGORI</span>
        </div>
        <h1 className="sr-only">Koleksi Hasanah Gold</h1>
      </header>

      <section className="collection-gallery" aria-label="Pilihan barang kemas" data-reveal>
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
          label="Lapan koleksi emas"
        />
        <noscript>
          <div className="collection-noscript">
            {jewellery.map((product) => (
              <WhatsAppLink code={product.code} subject={product.name} key={product.id}>
                {product.name}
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
              Kod rujukan {item.code} · {item.english} / {item.design}
            </p>
            <p>{item.description}</p>
          </div>
          <div className="collection-selection-actions">
            <WhatsAppLink className="button collection-enquire" code={item.code} subject={item.name}>
              Tanya stok &amp; harga ({item.code})
            </WhatsAppLink>
            <a className="button button-outline collection-catalogue-btn" href="/katalog/">
              Buka Katalog <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="collection-inspiration container" aria-labelledby="inspiration-heading" data-reveal>
        <div className="collection-section-head">
          <div>
            <p className="eyebrow">Inspirasi &amp; Gaya Pemakaian</p>
            <h2 id="inspiration-heading">Temui gaya yang serasi dengan acara anda</h2>
          </div>
          <p className="collection-section-note">
            Foto inspirasi gaya untuk membantu anda membayangkan padanan sebelum memilih rekaan di Katalog.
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
          <p className="eyebrow">Panduan Discovery</p>
          <h2 id="discovery-guide-heading">Cara mudah memilih sebelum ke butik</h2>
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
            alt="Perincian ukiran pada rekaan bangle emas"
            width="1024"
            height="1024"
            loading="lazy"
          />
          <span>PERINCIAN HALUS</span>
        </div>
        <div className="collection-visit-copy" data-reveal>
          <p className="eyebrow">Hasanah Gold · Panji Curve</p>
          <h2>
            <span data-text-reveal>Yang indah dipandang. </span>
            <span data-text-reveal>
              <em>Lebih indah dicuba.</em>
            </span>
          </h2>
          <p>
            Rasa beratnya di tangan, cari saiz yang selesa di jari. Singgah ke kedai untuk memilih barang kemas
            bersama kami.
          </p>
          <div className="collection-visit-actions">
            <a className="button collection-visit-btn" href="/katalog/">
              Terokai Katalog Penuh <ArrowRight size={14} aria-hidden="true" />
            </a>
            <a className="button button-outline collection-visit-btn" href="/#visit">
              Temui kami di Kuala Terengganu
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
