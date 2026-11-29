import { ArrowLeft, ArrowUpRight, MapPin, Clock, Phone, Mail, Share2 } from 'lucide-react';
import { business, mapsUrl } from '../data/business';
import WhatsAppLink from './WhatsAppLink';
import '../styles/collection.css';

const values = [
  {
    num: '01',
    title: 'Ketulenan Emas 916',
    body: 'Semua barang kemas di sini adalah emas 916 (22 karat). Anda boleh semak cop ketulenan dan timbang sendiri beratnya terus di kaunter bersama staf kami.',
  },
  {
    num: '02',
    title: 'Layanan Peribadi',
    body: 'Anda bebas mencuba, membandingkan rekaan dan mendapatkan panduan saiz di kaunter kami. Ambil masa anda untuk memilih tanpa sebarang paksaan.',
  },
  {
    num: '03',
    title: 'Rekaan Harian & Majlis',
    body: 'Sama ada untuk dipakai ke pejabat, hadiah ulang tahun atau hantaran majlis, kami ada pilihan daripada cincin belah rotan yang ringkas hingga rantai sauh dan loket ukir.',
  },
];

const steps = [
  {
    num: '01',
    title: 'Cuba & Padankan di Kaunter',
    body: 'Rasai berat dan keselesaan saiz cincin, gelang atau rantai secara langsung sebelum membuat pilihan.',
  },
  {
    num: '02',
    title: 'Semak Berat, Ketulenan & Harga',
    body: 'Maklumat berat, ketulenan emas dan harga semasa disahkan terus bersama staf di kaunter atau WhatsApp.',
  },
  {
    num: '03',
    title: 'Pertanyaan Awal Sebelum Berkunjung',
    body: 'Sebut kod rujukan dari katalog atau hantarkan gambar rekaan di WhatsApp untuk semak stok sebelum datang.',
  },
];

export default function AboutPage() {
  return (
    <div className="collection-page about-page">
      {/* ─── Breadcrumb topline ─── */}
      <header className="about-header container">
        <div className="collection-topline">
          <a href="/"><ArrowLeft size={14} /> Utama</a>
          <span>HASANAH GOLD / TENTANG KAMI</span>
          <span>KUALA TERENGGANU</span>
        </div>
      </header>

      {/* ─── 1 · Hero ─── */}
      <section className="about-hero container" aria-label="Pengenalan Hasanah Gold">
        <div className="about-hero-copy" data-reveal>
          <p className="eyebrow">Panji Curve · Kuala Terengganu</p>
          <h1>
            <span data-text-reveal>Keindahan Emas,</span>
            <span data-text-reveal><em>Keanggunan Anda.</em></span>
          </h1>
          <p className="about-hero-lede">
            Butik barang kemas emas 916 di Kuala Terengganu. Anda boleh datang sendiri ke kaunter
            untuk melihat, mencuba dan memilih rekaan harian mahupun untuk majlis.
          </p>
        </div>
        <div className="about-hero-visual" data-reveal>
          <img
            src="/images/editorial/hero-worn-gold.webp"
            alt="Detail perhiasan emas 22 karat pada tangan"
            width="1024"
            height="1024"
            loading="eager"
          />
          <span>EMAS 916 · 22 KARAT</span>
        </div>
      </section>

      {/* ─── 2 · Kisah Kami ─── */}
      <section className="about-story container" aria-labelledby="about-story-heading">
        <div className="about-story-photo" data-reveal>
          <img
            src="/images/editorial/contact-consultation.jpg"
            alt="Suasana konsultasi di butik Hasanah Gold"
            width="1024"
            height="1024"
            loading="lazy"
          />
          <span>BUTIK KAMI</span>
        </div>
        <div className="about-story-copy" data-reveal>
          <p className="eyebrow">Kisah Kami</p>
          <h2 id="about-story-heading">
            <span data-text-reveal>Bermula dari kecintaan</span>
            <span data-text-reveal><em>terhadap emas tulen.</em></span>
          </h2>
          <p>
            Di butik kami di Panji Curve, Kuala Terengganu, kami menyediakan barang kemas emas 916
            yang selesa dipakai setiap hari mahupun untuk majlis istimewa. Koleksi kami menggabungkan
            rekaan tradisional dan gaya moden agar mudah dipadankan.
          </p>
          <p>
            Dari cincin belah rotan yang ringkas hingga rantai sauh halus dan loket ukir, setiap
            barang dipilih untuk dipakai lama serta mudah dijadikan hadiah atau simpanan keluarga.
          </p>
        </div>
      </section>

      {/* ─── 3 · Nilai & Janji ─── */}
      <section className="about-values container" aria-labelledby="about-values-heading">
        <div className="about-values-head">
          <div>
            <p className="eyebrow">Nilai Kami</p>
            <h2 id="about-values-heading">
              <span data-text-reveal>Janji kami kepada </span>
              <span data-text-reveal><em>setiap pelanggan.</em></span>
            </h2>
          </div>
          <p className="about-values-note">
            Perkara yang kami pegang setiap hari di kaunter.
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

      {/* ─── 4 · Butik Kami (location card) ─── */}
      <section className="about-boutique container" aria-label="Maklumat butik Hasanah Gold">
        <div className="about-boutique-map" data-reveal>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
            <img
              src="/images/location/location-hasanah-gold.png"
              alt="Peta lokasi Hasanah Gold di Panji Curve, Jalan Panji Alam, Kuala Terengganu"
              width="1209"
              height="832"
              loading="lazy"
            />
            <span className="about-map-pill">Buka Google Maps <ArrowUpRight size={13} /></span>
          </a>
        </div>

        <div className="about-boutique-info" data-reveal>
          <p className="eyebrow">Butik Kami</p>
          <h2>
            <span data-text-reveal>Singgah &amp; </span>
            <span data-text-reveal><em>cuba sendiri.</em></span>
          </h2>

          <ul className="about-contact-list">
            <li>
              <MapPin size={15} aria-hidden="true" />
              <div>
                <strong>Alamat</strong>
                <address>{business.address}</address>
              </div>
            </li>
            <li>
              <Clock size={15} aria-hidden="true" />
              <div>
                <strong>Waktu Operasi</strong>
                <span>{business.hours}</span>
              </div>
            </li>
            <li>
              <Phone size={15} aria-hidden="true" />
              <div>
                <strong>Telefon</strong>
                <a href={`tel:${business.telephone}`}>{business.phone}</a>
              </div>
            </li>
            <li>
              <Mail size={15} aria-hidden="true" />
              <div>
                <strong>Emel</strong>
                <a href={`mailto:${business.email}`}>{business.email}</a>
              </div>
            </li>
            <li>
              <Share2 size={15} aria-hidden="true" />
              <div>
                <strong>Sosial</strong>
                <span className="about-socials">
                  <a href={business.socials.instagram ?? undefined} target="_blank" rel="noopener noreferrer">Instagram</a>
                  <span aria-hidden="true">·</span>
                  <a href={business.socials.tiktok ?? undefined} target="_blank" rel="noopener noreferrer">TikTok</a>
                </span>
              </div>
            </li>
          </ul>

          <div className="about-actions">
            <WhatsAppLink className="about-btn-primary">Tanya di WhatsApp</WhatsAppLink>
            <a className="about-btn-secondary" href={mapsUrl} target="_blank" rel="noopener noreferrer">
              Arah ke kedai <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </section>

      {/* ─── 5 · Pengalaman di Butik ─── */}
      <section className="about-experience container" aria-labelledby="about-experience-heading">
        <div className="about-experience-head" data-reveal>
          <div>
            <p className="eyebrow">Pengalaman di Butik</p>
            <h2 id="about-experience-heading">
              <span data-text-reveal>Cara kami </span>
              <span data-text-reveal><em>melayani anda.</em></span>
            </h2>
          </div>
          <p className="about-experience-note">
            Tiga cara mudah sebelum dan semasa anda singgah ke kedai.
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

      {/* ─── 6 · CTA Footer ─── */}
      <section className="about-cta" data-reveal>
        <div className="about-cta-inner container">
          <img
            src="/images/logo/hasanah-gold-logo.jpg"
            alt="Logo Hasanah Gold"
            className="about-cta-mark"
            width="56"
            height="56"
          />
          <h2>
            <span data-text-reveal>Singgah atau </span>
            <span data-text-reveal><em>tanya kami dahulu.</em></span>
          </h2>
          <p>
            Nak semak harga emas semasa, stok rekaan tertentu atau saiz yang ada? Terus mesej kami
            di WhatsApp atau singgah ke butik di Panji Curve, Kuala Terengganu.
          </p>
          <div className="about-cta-actions">
            <WhatsAppLink className="about-btn-primary">Hubungi di WhatsApp</WhatsAppLink>
            <a className="about-btn-secondary" href="/koleksi/">
              Lihat Koleksi <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
