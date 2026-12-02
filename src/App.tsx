import CataloguePage from './components/CataloguePage';
import Navbar from './components/Navbar';
import EditorialHome from './components/EditorialHome';
import SiteFooter from './components/SiteFooter';
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton';
import { usePageMotion } from './motion/usePageMotion';
import CollectionPage from './components/CollectionPage';
import AboutPage from './components/AboutPage';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';

function AppShell({ path }: { path: string }) {
  usePageMotion(path);
  const { tr } = useLanguage();
  const isCatalogue = path.replace(/\/$/, '') === '/katalog';
  const isCollection = path.replace(/\/$/, '') === '/koleksi';
  const isAbout = path.replace(/\/$/, '') === '/tentang';
  return <>
    <a className="skip-link" href="#main">{tr('Langkau ke kandungan', 'Skip to content')}</a>
    <Navbar />
    <main id="main" key={path} className="page-transition">
      {isCollection ? <CollectionPage /> : isCatalogue ? <CataloguePage /> : isAbout ? <AboutPage /> : <EditorialHome />}
    </main>
    <SiteFooter />
    <WhatsAppFloatingButton />
  </>;
}

export default function App({ path = typeof window === 'undefined' ? '/' : window.location.pathname }: { path?: string }) {
  return (
    <LanguageProvider>
      <AppShell path={path} />
    </LanguageProvider>
  );
}
