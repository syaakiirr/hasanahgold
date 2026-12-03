import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ZoomIn, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { jewellery } from '../data/jewellery';
import { useLanguage } from '../contexts/LanguageContext';
import JewelleryImage from './JewelleryImage';
import WhatsAppLink from './WhatsAppLink';
import '../styles/editorial-home.css';

export default function GalleryGrid({ catalogue = false }: { catalogue?: boolean }) {
  const { lang, tr } = useLanguage();
  const galleryFilters = [
    { label: tr('Semua', 'All'), ids: jewellery.map((item) => item.id) },
    { label: tr('Cincin', 'Rings'), ids: ['rings'] },
    { label: tr('Gelang & Bangle', 'Bracelets & Bangles'), ids: ['bracelets', 'bangles', 'anklets'] },
    { label: tr('Rantai & Loket', 'Necklaces & Pendants'), ids: ['necklaces', 'pendants'] },
    { label: tr('Subang', 'Earrings'), ids: ['earrings'] },
    { label: tr('Aksesori', 'Accessories'), ids: ['accessories'] },
  ];

  const featured = catalogue ? jewellery : [jewellery[0], jewellery[1], jewellery[2], jewellery[4]];
  const [filter, setFilter] = useState(0);
  const reducedMotion = useReducedMotion();
  const visibleItems = featured
    .map((product, index) => ({ product, index }))
    .filter(({ product }) => galleryFilters[filter].ids.includes(product.id));
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const item = selected === null ? null : featured[selected];
  const navigate = (direction: number) => {
    const current = visibleItems.findIndex((entry) => entry.index === selected);
    setSelected(visibleItems[(current + direction + visibleItems.length) % visibleItems.length].index);
  };
  useEffect(() => {
    if (selected === null) return;
    dialog.current?.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [selected]);

  return (
    <>
      <section
        id="collections"
        className={`ed-collections ed-container ${catalogue ? 'catalogue-gallery' : 'home-gallery'}`}
        aria-labelledby="ed-collection-title"
      >
        <div className="ed-section-heading">
          <div>
            <p className="ed-overline">
              {catalogue ? tr('HASANAH GOLD / KATALOG', 'HASANAH GOLD / CATALOGUE') : tr('01 / PILIHAN KOLEKSI', '01 / CURATED COLLECTIONS')}
            </p>
            {catalogue ? (
              <h1 id="ed-collection-title">{tr('Katalog barang kemas.', 'Jewellery catalogue.')}</h1>
            ) : (
              <h2 id="ed-collection-title">
                <span data-text-reveal>{tr('Terokai Koleksi Eksklusif', 'Explore Our')}</span>
                <span data-text-reveal>{tr('di Butik Kami.', 'Boutique Collection.')}</span>
              </h2>
            )}
          </div>
          <a className="ed-text-link" href={catalogue ? '/koleksi/' : '/katalog/'}>
            {catalogue ? tr('Lihat koleksi', 'View collections') : tr('Lihat semua katalog', 'View full catalogue')}
          </a>
        </div>
        {catalogue && (
          <>
            <p className="ed-gallery-description">
              {tr('Pilih kategori di bawah, atau tekan mana-mana gambar untuk lihat lebih dekat.', 'Choose a category below, or tap any piece for a closer look.')}
            </p>
            <div className="ed-gallery-filters" role="group" aria-label={tr('Tapis galeri barang kemas', 'Filter jewellery gallery')}>
              {galleryFilters.map((category, index) => (
                <button key={category.label} aria-pressed={filter === index} onClick={() => setFilter(index)}>
                  {category.label}
                </button>
              ))}
            </div>
            <p className="ed-gallery-count" aria-live="polite">
              {visibleItems.length} {tr('rekaan dalam galeri', 'designs in gallery')}
            </p>
          </>
        )}
        <motion.div layout={catalogue && !reducedMotion} className="ed-products">
          <AnimatePresence initial={false} mode="popLayout">
            {visibleItems.map(({ product, index }) => {
              const productName = lang === 'en' ? product.nameEn : product.name;
              return (
                <motion.article
                  layout={catalogue && !reducedMotion}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: reducedMotion ? 0 : 0.25 }}
                  className="ed-product"
                  key={product.id}
                >
                  <button
                    className="ed-product-image"
                    aria-label={tr(`Lihat dekat ${productName}`, `Inspect ${productName}`)}
                    aria-haspopup="dialog"
                    onClick={(event) => {
                      opener.current = event.currentTarget;
                      setSelected(index);
                    }}
                  >
                    <JewelleryImage src={`/images/collection/${product.id}.webp`} alt={`${productName.toLowerCase()} gold`} />
                    <span className="ed-image-action">
                      <ZoomIn size={28} />
                      <span>{tr('Lihat dekat', 'Quick view')}</span>
                    </span>
                  </button>
                  <a className="ed-product-title" href={`/koleksi/#${product.id}`}>
                    <div>
                      <span className="ed-overline">
                        {product.code} · {product.english}
                      </span>
                      <h3>{productName}</h3>
                    </div>
                  </a>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>
      <dialog
        className={`ed-lightbox ${catalogue ? 'catalogue-lightbox' : 'home-lightbox'}`}
        ref={dialog}
        aria-labelledby="ed-detail-title"
        onClose={() => {
          setSelected(null);
          opener.current?.focus();
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            navigate(event.key === 'ArrowRight' ? 1 : -1);
            return;
          }
          if (event.key !== 'Tab') return;
          const controls = event.currentTarget.querySelectorAll<HTMLElement>('button, a[href]');
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const box = event.currentTarget.getBoundingClientRect();
          if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)
            dialog.current?.close();
        }}
      >
        {item && (
          <>
            <button className="ed-lightbox-close" aria-label={tr('Tutup gambar', 'Close preview')} autoFocus onClick={() => dialog.current?.close()}>
              <X size={22} />
            </button>
            <div className="ed-lightbox-layout">
              <div className="ed-lightbox-image">
                <JewelleryImage
                  key={item.id}
                  src={`/images/collection/${item.id}.webp`}
                  alt={`${(lang === 'en' ? item.nameEn : item.name).toLowerCase()} gold`}
                  priority
                />
              </div>
              <div className="ed-lightbox-info">
                <p className="ed-overline">
                  HASANAH GOLD / {item.english} · {tr('Kod rujukan', 'Reference code')} {item.code}
                </p>
                <h2 id="ed-detail-title">{lang === 'en' ? item.nameEn : item.name}</h2>
                <p>{lang === 'en' ? item.descriptionEn : item.description}</p>
                <WhatsAppLink className="ed-button" code={item.code} subject={lang === 'en' ? item.nameEn : item.name}>
                  {tr(`Tanya stok & harga (${item.code})`, `Check stock & price (${item.code})`)}
                </WhatsAppLink>
                <a className="ed-text-link" href={`/koleksi/#${item.id}`}>
                  {tr('Lihat di halaman Koleksi', 'View on Collections page')}
                </a>
                <div className="ed-lightbox-navigation">
                  <button aria-label={tr('Gambar sebelumnya', 'Previous image')} disabled={visibleItems.length < 2} onClick={() => navigate(-1)}>
                    <ArrowLeft size={18} />
                  </button>
                  <span>
                    {visibleItems.findIndex((entry) => entry.index === selected) + 1} / {visibleItems.length}
                  </span>
                  <button aria-label={tr('Gambar seterusnya', 'Next image')} disabled={visibleItems.length < 2} onClick={() => navigate(1)}>
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
