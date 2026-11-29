import { inspirationProducts, products } from '../data/products';
import ProductCard from './ProductCard';
import CollectionCarousel from './visual/CollectionCarousel';

export default function FeaturedProducts({ curated = false }: { curated?: boolean }) {
  const items = curated ? inspirationProducts : products;
  return <section id={curated ? 'inspiration' : 'products'} className="section products-section"><div className="container">
    {curated && <p className="eyebrow section-eyebrow">Idea untuk anda</p>}
    <div className="section-heading" data-reveal>
      <div>
        <h2>{curated ? 'Mana satu pilihan anda?' : 'Cari yang sesuai dengan anda.'}</h2>
        {curated && <p className="image-note" style={{ marginTop: 10 }}>Inspirasi gaya harian, majlis dan set hadiah — tekan gambar untuk semak stok rekaan tersebut di WhatsApp.</p>}
      </div>
      <a className="button button-outline" href="/katalog/">{curated ? 'Terokai semua katalog' : 'Lihat katalog'}</a>
    </div>
    <CollectionCarousel>{items.map((product) => <ProductCard key={product.id} product={product} />)}</CollectionCarousel>
    <p className="image-note">Nota: Gambar di atas ialah visual editorial &amp; inspirasi gaya. Hubungi kami di WhatsApp untuk gambar sebenar stok di kedai.</p>
    <a className="button button-outline mobile-view-more" href="/katalog/">{curated ? 'Terokai semua katalog' : 'Lihat katalog'}</a>
  </div></section>;
}
