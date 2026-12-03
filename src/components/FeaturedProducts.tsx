import { inspirationProducts, products } from '../data/products';
import { useLanguage } from '../contexts/LanguageContext';
import ProductCard from './ProductCard';
import CollectionCarousel from './visual/CollectionCarousel';

export default function FeaturedProducts({ curated = false }: { curated?: boolean }) {
  const { tr } = useLanguage();
  const items = curated ? inspirationProducts : products;
  return (
    <section id={curated ? 'inspiration' : 'products'} className="section products-section">
      <div className="container">
        {curated && <p className="eyebrow section-eyebrow">{tr('Idea untuk anda', 'Curated for you')}</p>}
        <div className="section-heading" data-reveal>
          <div>
            <h2>
              {curated
                ? tr('Gaya Manakah Menawan Hati Anda?', 'Find Your Signature Style.')
                : tr('Temui Pilihan yang Mencerminkan Diri Anda.', 'Discover Your Signature Piece.')}
            </h2>
            {curated && (
              <p className="image-note" style={{ marginTop: 10 }}>
                {tr(
                  'Inspirasi gaya harian, majlis dan set hadiah — tekan gambar untuk semak stok rekaan tersebut di WhatsApp.',
                  'Everyday, occasion and gift set inspiration — tap any photo to check live stock on WhatsApp.',
                )}
              </p>
            )}
          </div>
          <a className="button button-outline" href="/katalog/">
            {curated ? tr('Terokai semua katalog', 'Explore full catalogue') : tr('Lihat katalog', 'View catalogue')}
          </a>
        </div>
        <CollectionCarousel>{items.map((product) => <ProductCard key={product.id} product={product} />)}</CollectionCarousel>
        <p className="image-note">
          {tr(
            'Nota: Gambar di atas ialah visual editorial & inspirasi gaya. Hubungi kami di WhatsApp untuk gambar sebenar stok di kedai.',
            'Note: Images above are editorial styling visuals. Message us on WhatsApp for real-time in-store stock photos.',
          )}
        </p>
        <a className="button button-outline mobile-view-more" href="/katalog/">
          {curated ? tr('Terokai semua katalog', 'Explore full catalogue') : tr('Lihat katalog', 'View catalogue')}
        </a>
      </div>
    </section>
  );
}
