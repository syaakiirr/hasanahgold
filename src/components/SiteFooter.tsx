import { business, mapsUrl, navigation, navigationHref, whatsappUrl } from '../data/business';
import { jewellery as collections } from '../data/jewellery';
import '../styles/site-footer.css';

type FooterLink = { label: string; href: string; external?: boolean };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Laman',
    links: navigation.map(([id, label]) => ({ label, href: navigationHref(id) })),
  },
  {
    title: 'Koleksi',
    links: [
      ...collections.slice(0, 4).map((item) => ({ label: item.name, href: `/koleksi/#${item.id}` })),
      { label: 'Semua koleksi', href: '/koleksi/' },
    ],
  },
  {
    title: 'Kedai',
    links: [
      { label: 'Lokasi kedai', href: mapsUrl, external: true },
      { label: business.phone, href: `tel:${business.telephone}` },
      { label: 'E-mel', href: `mailto:${business.email}` },
    ],
  },
  {
    title: 'Ikuti',
    links: [
      { label: 'Instagram', href: business.socials.instagram, external: true },
      { label: 'TikTok', href: business.socials.tiktok, external: true },
      { label: 'WhatsApp', href: whatsappUrl(), external: true },
    ],
  },
];

export default function SiteFooter() {
  const toTop = () => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand-block">
            <a className="footer-brand" href="/#home">{business.name}</a>
            <p className="footer-blurb">
              Hasanah Gold, Kuala Terengganu. Barang kemas emas untuk dipakai, diberi dan dikenang.
            </p>
          </div>

          <nav className="footer-nav" aria-label="Pautan footer">
            {columns.map((column) => (
              <div className="footer-col" key={column.title}>
                <h3 className="footer-heading">{column.title}</h3>
                <ul className="footer-links">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : null)}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">© {new Date().getFullYear()} {business.name}. Hak cipta terpelihara.</p>
          <p className="footer-credit">Developed by @syaakiirr</p>
          <button className="footer-top-link" type="button" onClick={toTop}>Kembali ke atas</button>
        </div>
      </div>
    </footer>
  );
}
