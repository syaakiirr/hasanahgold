import { business, getNavigation, mapsUrl, navigationHref, whatsappUrl } from '../data/business';
import { jewellery as collections } from '../data/jewellery';
import { useLanguage } from '../contexts/LanguageContext';
import '../styles/site-footer.css';

type FooterLink = { label: string; href: string; external?: boolean };

export default function SiteFooter() {
  const { lang, tr } = useLanguage();
  const navItems = getNavigation(lang);

  const columns: { title: string; links: FooterLink[] }[] = [
    {
      title: tr('Laman', 'Pages'),
      links: navItems.map(([id, label]) => ({ label, href: navigationHref(id) })),
    },
    {
      title: tr('Art of Gold', 'The Art of Gold'),
      links: [
        ...collections.slice(0, 4).map((item) => ({
          label: lang === 'en' ? item.english : item.name,
          href: `/koleksi/#${item.id}`,
        })),
        { label: tr('Terokai Art of Gold', 'Explore The Art of Gold'), href: '/koleksi/' },
      ],
    },
    {
      title: tr('Kedai', 'Boutique'),
      links: [
        { label: tr('Lokasi kedai', 'Store location'), href: mapsUrl, external: true },
        { label: business.phone, href: `tel:${business.telephone}` },
        { label: tr('E-mel', 'Email'), href: `mailto:${business.email}` },
      ],
    },
    {
      title: tr('Ikuti', 'Follow'),
      links: [
        { label: 'Instagram', href: business.socials.instagram, external: true },
        { label: 'TikTok', href: business.socials.tiktok, external: true },
        { label: 'WhatsApp', href: whatsappUrl(undefined, undefined, lang), external: true },
      ],
    },
  ];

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
              {tr(
                'Hasanah Gold, Kuala Terengganu. Barang kemas emas untuk dipakai, diberi dan dikenang.',
                'Hasanah Gold, Kuala Terengganu. Fine 916 gold jewellery to wear, gift and treasure.',
              )}
            </p>
          </div>

          <nav className="footer-nav" aria-label={tr('Pautan footer', 'Footer links')}>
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
          <p className="footer-copy">
            © {new Date().getFullYear()} {business.name}. {tr('Hak cipta terpelihara.', 'All rights reserved.')}
          </p>
          <p className="footer-credit">Developed by @syaakiirr</p>
          <button className="footer-top-link" type="button" onClick={toTop}>
            {tr('Kembali ke atas', 'Back to top')}
          </button>
        </div>
      </div>
    </footer>
  );
}
