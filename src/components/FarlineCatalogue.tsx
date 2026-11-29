import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Search, X } from 'lucide-react';
import {
  catalogueCategories,
  catalogueHighlights,
  catalogueProducts,
  type CatalogueCategory,
  type CatalogueHighlight,
  type CatalogueProduct,
} from '../data/catalogue';
import JewelleryImage from './JewelleryImage';
import WhatsAppLink from './WhatsAppLink';
import '../styles/farline-catalogue.css';

const NecklaceViewer3D = lazy(() => import('./three/NecklaceViewer3D'));
const RingViewer3D = lazy(() => import('./three/RingViewer3D'));
const BraceletViewer3D = lazy(() => import('./three/BraceletViewer3D'));
const BangleViewer3D = lazy(() => import('./three/BangleViewer3D'));
const PendantViewer3D = lazy(() => import('./three/PendantViewer3D'));
const AnkletViewer3D = lazy(() => import('./three/AnkletViewer3D'));
const AccessoriesViewer3D = lazy(() => import('./three/AccessoriesViewer3D'));
const EarringsViewer3D = lazy(() => import('./three/EarringsViewer3D'));
const FloralRingViewer3D = lazy(() => import('./three/FloralRingViewer3D'));
const AnchorNecklaceViewer3D = lazy(() => import('./three/AnchorNecklaceViewer3D'));
const KnotStudsViewer3D = lazy(() => import('./three/KnotStudsViewer3D'));
const HeartPendantViewer3D = lazy(() => import('./three/HeartPendantViewer3D'));
const TwistedBangleViewer3D = lazy(() => import('./three/TwistedBangleViewer3D'));

const finishes = [
  { id: '916', label: 'Emas 916', swatch: '#c99738' },
  { id: 'two-tone', label: 'Dua Tona', swatch: 'linear-gradient(135deg, #c99738 50%, #e6dfd5 50%)' },
  { id: 'matte', label: 'Kemasan Matte', swatch: '#b38b46' },
] as const;

type SortOption = 'featured' | 'name-asc';

function renderProductMedia(item: CatalogueProduct, finishId: (typeof finishes)[number]['id']) {
  switch (item.viewer3dId) {
    case 'necklaces':
      return (
        <Suspense fallback={<div className="necklace-3d-loading">Memuatkan model 3D emas 22K...</div>}>
          <NecklaceViewer3D finish={finishId} />
        </Suspense>
      );
    case 'rings':
      return (
        <Suspense fallback={<div className="necklace-3d-loading">Memuatkan model 3D cincin emas 22K...</div>}>
          <RingViewer3D finish={finishId} />
        </Suspense>
      );
    case 'bracelets':
      return (
        <Suspense fallback={<div className="necklace-3d-loading">Memuatkan model 3D gelang emas 22K...</div>}>
          <BraceletViewer3D finish={finishId} />
        </Suspense>
      );
    case 'bangles':
      return (
        <Suspense fallback={<div className="necklace-3d-loading">Memuatkan model 3D bangle emas 22K...</div>}>
          <BangleViewer3D finish={finishId} />
        </Suspense>
      );
    case 'pendants':
      return (
        <Suspense fallback={<div className="necklace-3d-loading">Memuatkan model 3D loket emas 22K...</div>}>
          <PendantViewer3D finish={finishId} />
        </Suspense>
      );
    case 'anklets':
      return (
        <Suspense fallback={<div className="necklace-3d-loading">Memuatkan model 3D gelang kaki emas 22K...</div>}>
          <AnkletViewer3D finish={finishId} />
        </Suspense>
      );
    case 'accessories':
      return (
        <Suspense fallback={<div className="necklace-3d-loading">Memuatkan koleksi 3D aksesori emas 22K...</div>}>
          <AccessoriesViewer3D finish={finishId} />
        </Suspense>
      );
    case 'earrings':
      return (
        <Suspense fallback={<div className="necklace-3d-loading">Memuatkan model 3D subang emas 22K...</div>}>
          <EarringsViewer3D finish={finishId} />
        </Suspense>
      );
    case 'floral-ring':
      return (
        <Suspense fallback={<div className="necklace-3d-loading">Memuatkan model 3D cincin permata bunga 22K...</div>}>
          <FloralRingViewer3D finish={finishId} />
        </Suspense>
      );
    case 'anchor-necklace':
      return (
        <Suspense fallback={<div className="necklace-3d-loading">Memuatkan model 3D rantai sauh halus 22K...</div>}>
          <AnchorNecklaceViewer3D finish={finishId} />
        </Suspense>
      );
    case 'knot-studs':
      return (
        <Suspense fallback={<div className="necklace-3d-loading">Memuatkan model 3D subang stud simpul 22K...</div>}>
          <KnotStudsViewer3D finish={finishId} />
        </Suspense>
      );
    case 'heart-pendant':
      return (
        <Suspense fallback={<div className="necklace-3d-loading">Memuatkan model 3D loket hati berukir 22K...</div>}>
          <HeartPendantViewer3D finish={finishId} />
        </Suspense>
      );
    case 'twisted-bangle':
      return (
        <Suspense fallback={<div className="necklace-3d-loading">Memuatkan model 3D bangle pintal klasik 22K...</div>}>
          <TwistedBangleViewer3D finish={finishId} />
        </Suspense>
      );
    default:
      return <JewelleryImage key={item.id} src={item.image} alt={item.alt} priority />;
  }
}

export default function FarlineCatalogue() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<CatalogueCategory[]>([]);
  const [selectedHighlights, setSelectedHighlights] = useState<CatalogueHighlight[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [finishIndex, setFinishIndex] = useState(0);

  const opener = useRef<HTMLButtonElement | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const visible = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = catalogueProducts.filter((product) => {
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(product.category)
      ) {
        return false;
      }
      if (
        selectedHighlights.length > 0 &&
        !selectedHighlights.some((tag) => product.highlights.includes(tag))
      ) {
        return false;
      }
      if (q) {
        const hay = `${product.name} ${product.english} ${product.code} ${product.categoryLabel} ${product.design}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'name-asc') return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    return filtered;
  }, [searchQuery, selectedCategories, selectedHighlights, sortBy]);

  const selectedPosition = visible.findIndex((item) => item.id === selectedId);
  const selectedItem = selectedPosition >= 0 ? visible[selectedPosition] : null;
  const activeFinish = finishes[finishIndex];
  const hasActiveFilters =
    searchQuery.trim().length > 0 || selectedCategories.length > 0 || selectedHighlights.length > 0;

  useEffect(() => {
    if (!selectedItem) return;
    dialog.current?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [selectedItem]);

  const toggleCategory = (cat: CatalogueCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat],
    );
  };

  const toggleHighlight = (tag: CatalogueHighlight) => {
    setSelectedHighlights((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    );
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setSelectedHighlights([]);
    setSortBy('featured');
  };

  const move = (direction: number) => {
    if (visible.length === 0 || selectedPosition < 0) return;
    const next = visible[(selectedPosition + direction + visible.length) % visible.length];
    setSelectedId(next.id);
  };

  const open = (id: string, button: HTMLButtonElement) => {
    opener.current = button;
    setSelectedId(id);
  };

  const close = () => dialog.current?.close();

  return (
    <section className="shop-catalogue" aria-labelledby="catalogue-title">
      <div className="container shop-shell">
        <div className="shop-layout">
          <header className="shop-intro" data-reveal>
            <h1 id="catalogue-title">
              <span data-text-reveal>Katalog Kami</span>
            </h1>
            <p className="shop-subtitle">Koleksi emas 916 pilihan khas untuk anda.</p>
          </header>

          <aside className="shop-sidebar" aria-label="Penapis katalog">
            <div className="shop-filter-group">
              <label htmlFor="shop-search-input" className="shop-filter-heading">
                CARI REKAAN
              </label>
              <div className="shop-search-box">
                <Search size={14} className="shop-search-icon" aria-hidden="true" />
                <input
                  id="shop-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Cari rekaan..."
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="shop-search-clear"
                    aria-label="Kosongkan carian"
                    onClick={() => setSearchQuery('')}
                  >
                    <X size={14} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <div className="shop-mobile-select-wrap">
              <label htmlFor="shop-mobile-collection" className="shop-filter-heading">
                JENIS PRODUK
              </label>
              <select
                id="shop-mobile-collection"
                className="shop-select"
                value={selectedCategories.length === 1 ? selectedCategories[0] : 'all'}
                onChange={(event) => {
                  const val = event.target.value;
                  setSelectedCategories(val === 'all' ? [] : [val as CatalogueCategory]);
                }}
              >
                <option value="all">Semua Jenis</option>
                {catalogueCategories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="shop-filter-group shop-desktop-collections">
              <h2 className="shop-filter-heading">JENIS PRODUK</h2>
              <div className="shop-pill-group shop-pill-grid" role="group" aria-label="Tapis mengikut jenis produk">
                {catalogueCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    className={`shop-pill${selectedCategories.includes(cat.id) ? ' is-active' : ''}`}
                    aria-pressed={selectedCategories.includes(cat.id)}
                    onClick={() => toggleCategory(cat.id)}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="shop-filter-group shop-highlight-group">
              <h2 className="shop-filter-heading">PILIHAN KHAS</h2>
              <div className="shop-pill-group" role="group" aria-label="Tapis mengikut pilihan khas">
                {catalogueHighlights.map((tag) => (
                  <button
                    key={tag.id}
                    type="button"
                    className={`shop-pill${selectedHighlights.includes(tag.id) ? ' is-active' : ''}`}
                    aria-pressed={selectedHighlights.includes(tag.id)}
                    onClick={() => toggleHighlight(tag.id)}
                  >
                    {tag.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              className={`shop-reset-btn${hasActiveFilters ? '' : ' is-hidden'}`}
              aria-hidden={!hasActiveFilters}
              tabIndex={hasActiveFilters ? 0 : -1}
              onClick={resetFilters}
            >
              <RotateCcw size={13} aria-hidden="true" /> Set semula penapis
            </button>
          </aside>

          <div className="shop-main">
            {visible.length > 0 ? (
              <div className="shop-grid">
                {visible.map((product, index) => (
                  <article className="shop-card" key={product.id}>
                    <button
                      type="button"
                      className="shop-card-btn"
                      aria-haspopup="dialog"
                      aria-label={`Lihat perincian ${product.name}`}
                      onClick={(event) => open(product.id, event.currentTarget)}
                    >
                      <div className="shop-card-media">
                        <JewelleryImage
                          src={product.image}
                          alt={product.alt}
                          priority={index < 3}
                        />
                        {product.badge && (
                          <span className="shop-card-badge">
                            {product.badge}
                          </span>
                        )}
                      </div>
                      <div className="shop-card-meta">
                        <h3>{product.name}</h3>
                      </div>
                    </button>
                  </article>
                ))}
              </div>
            ) : (
              <div className="shop-empty">
                <h2>Tiada rekaan sepadan</h2>
                <p>Cuba tukar kata kunci atau kosongkan penapis untuk melihat semua rekaan.</p>
                <button type="button" className="button" onClick={resetFilters}>
                  Tunjuk semua rekaan
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <dialog
        className="farline-lightbox"
        ref={dialog}
        aria-labelledby="farline-detail-title"
        onClose={() => {
          setSelectedId(null);
          window.requestAnimationFrame(() => opener.current?.focus());
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') return;
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            move(event.key === 'ArrowRight' ? 1 : -1);
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        {selectedItem && (
          <div className="farline-pdp">
            <div className="farline-pdp-media">
              <div className="farline-pdp-stage">
                <button
                  className="farline-pdp-nav farline-pdp-prev"
                  type="button"
                  aria-label="Produk sebelumnya"
                  disabled={visible.length < 2}
                  onClick={() => move(-1)}
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                </button>
                <div className="farline-pdp-photo">
                  {renderProductMedia(selectedItem, activeFinish.id)}
                </div>
                <button
                  className="farline-pdp-nav farline-pdp-next"
                  type="button"
                  aria-label="Produk seterusnya"
                  disabled={visible.length < 2}
                  onClick={() => move(1)}
                >
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
                <div className="farline-pdp-stage-foot">
                  <span>
                    {String(selectedPosition + 1).padStart(2, '0')} / {String(visible.length).padStart(2, '0')}
                  </span>
                </div>
                <div className="farline-pdp-progress" aria-hidden="true">
                  {visible.map((product) => (
                    <span
                      key={product.id}
                      className={product.id === selectedItem.id ? 'is-active' : undefined}
                    />
                  ))}
                </div>
              </div>
              <div className="farline-pdp-thumbs" aria-label="Pilih rekaan lain">
                {visible.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    className={product.id === selectedItem.id ? 'is-active' : undefined}
                    aria-label={product.name}
                    aria-pressed={product.id === selectedItem.id}
                    onClick={() => setSelectedId(product.id)}
                  >
                    <JewelleryImage src={product.image} alt={product.alt} />
                  </button>
                ))}
              </div>
            </div>

            <div className="farline-pdp-info">
              <div className="farline-pdp-topbar">
                <p className="farline-pdp-crumb">
                  KOLEKSI / {selectedItem.english.toUpperCase()} / {selectedItem.code}
                </p>
                <button className="farline-close" type="button" aria-label="Tutup paparan" autoFocus onClick={close}>
                  <X size={19} aria-hidden="true" />
                </button>
              </div>
              <h2 id="farline-detail-title">{selectedItem.name}</h2>
              <p className="farline-pdp-status">
                <strong>{selectedItem.code}</strong> · <strong>Emas 916</strong>{' '}
                <span>STOK DI KEDAI · TANYA BERAT &amp; HARGA</span>
              </p>
              <p className="farline-pdp-desc">{selectedItem.description}</p>

              {selectedItem.viewer3dId && (
                <div className="farline-pdp-option">
                  <span className="farline-pdp-label">
                    KEMASAN — <strong>{activeFinish.label.toUpperCase()}</strong>
                  </span>
                  <div className="farline-pdp-swatches" role="group" aria-label="Pilih kemasan">
                    {finishes.map((finish, index) => (
                      <button
                        key={finish.id}
                        type="button"
                        aria-label={finish.label}
                        aria-pressed={finishIndex === index}
                        onClick={() => setFinishIndex(index)}
                      >
                        <span style={{ background: finish.swatch }} />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="farline-pdp-ctas">
                <WhatsAppLink
                  className="farline-pdp-primary"
                  code={selectedItem.code}
                  subject={
                    selectedItem.viewer3dId
                      ? `${selectedItem.name}, ${activeFinish.label}`
                      : selectedItem.name
                  }
                >
                  Tanya stok &amp; harga ({selectedItem.code})
                </WhatsAppLink>
                <a className="farline-pdp-secondary" href={`/koleksi/#${selectedItem.category}`}>
                  Lihat di halaman Koleksi
                </a>
              </div>
              <p className="farline-pdp-trust">SEMAK BERAT &amp; HARGA · CUBA DI KEDAI · PANJI CURVE</p>
              <dl className="farline-pdp-specs">
                <div>
                  <dt>KOD RUJUKAN</dt>
                  <dd>{selectedItem.code} — sebut kod ini semasa bertanya di WhatsApp.</dd>
                </div>
                <div>
                  <dt>KETULENAN</dt>
                  <dd>Emas 916 (22K), disahkan di kaunter.</dd>
                </div>
                <div>
                  <dt>REKAAN</dt>
                  <dd>{selectedItem.design}</dd>
                </div>
                <div>
                  <dt>PEMAKAIAN</dt>
                  <dd>{selectedItem.detail}</dd>
                </div>
                <div>
                  <dt>BUTIK</dt>
                  <dd>Lot 11-A &amp; 12-A, Panji Curve, Kuala Terengganu.</dd>
                </div>
              </dl>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
