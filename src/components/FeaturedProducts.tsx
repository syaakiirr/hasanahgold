import { inspirationProducts, products } from '../data/products';
import ProductCard from './ProductCard';
import WhatsAppLink from './WhatsAppLink';
import CollectionCarousel from './visual/CollectionCarousel';

export default function FeaturedProducts({ curated = false }: { curated?: boolean }) {
  const items = curated ? inspirationProducts : products;
  return <section id={curated ? 'inspiration' : 'products'} className="section products-section"><div className="container">
    {curated && <p className="eyebrow section-eyebrow">Idea untuk anda</p>}
    <div className="section-heading" data-reveal><h2>{curated ? 'Mana satu pilihan anda?' : 'Cari yang sesuai dengan anda.'}</h2>{curated ? <WhatsAppLink className="button button-outline" subject="koleksi emas Hasanah Gold">Tanya harga di WhatsApp</WhatsAppLink> : <a className="button button-outline" href="/katalog/">Lihat katalog</a>}</div>
    <CollectionCarousel>{items.map((product) => <ProductCard key={product.id} product={product} />)}</CollectionCarousel>
    {curated ? <WhatsAppLink className="button button-outline mobile-view-more" subject="koleksi emas Hasanah Gold">Tanya harga di WhatsApp</WhatsAppLink> : <a className="button button-outline mobile-view-more" href="/katalog/">Lihat katalog</a>}
  </div></section>;
}
