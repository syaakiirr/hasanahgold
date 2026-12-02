import type { Category } from '../data/products';
import { useLanguage } from '../contexts/LanguageContext';
import JewelleryImage from './JewelleryImage';
import WhatsAppLink from './WhatsAppLink';

export interface ProductCardItem {
  id: string;
  category: Category;
  name: string;
  nameEn?: string;
  subject: string;
  subjectEn?: string;
  image: string;
  alt: string;
  isPlaceholder: boolean;
}

export default function ProductCard({ product }: { product: ProductCardItem }) {
  const { lang, tr } = useLanguage();
  const displayName = lang === 'en' && product.nameEn ? product.nameEn : product.name;
  const displaySubject = lang === 'en' && product.subjectEn ? product.subjectEn : product.subject;

  return (
    <article className="product" data-reveal>
      <WhatsAppLink
        className="product-photo"
        subject={displaySubject}
        aria-label={tr(`Tanya tentang ${displaySubject}`, `Enquire about ${displaySubject}`)}
      >
        <div className="product-detail-image" aria-hidden="true">
          <JewelleryImage src={product.image} alt={`${tr('Perincian', 'Detail of')} ${displayName}`} />
        </div>
        <JewelleryImage src={product.image} alt={product.alt} />
        <span className="product-quick-view">
          {tr(`Semak stok ${displaySubject.toLowerCase()}`, `Check stock: ${displaySubject}`)}
        </span>
      </WhatsAppLink>
    </article>
  );
}
