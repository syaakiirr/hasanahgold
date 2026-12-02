import { X, Menu, Search } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { business, getNavigation, navigationHref } from '../data/business';
import { jewellery as collections } from '../data/jewellery';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

export function Brand() {
  const { tr } = useLanguage();
  return (
    <a className="brand" href="/#home" aria-label={`${business.name}, ${tr('utama', 'home')}`}>
      <img src="/images/logo/hasanah-gold-logo.jpg" width="46" height="46" alt={business.name} />
      <span className="brand-wordmark">
        <strong>Hasanah</strong>
        <small>GOLD</small>
      </span>
    </a>
  );
}

export default function Navbar() {
  const { lang, tr } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [wideScreen, setWideScreen] = useState(true);
  const [query, setQuery] = useState('');
  const toggle = useRef<HTMLButtonElement>(null);
  const searchToggle = useRef<HTMLButtonElement>(null);
  const searchDialog = useRef<HTMLDialogElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const header = useRef<HTMLElement>(null);
  const navItems = getNavigation(lang);
  const matches = collections.filter((category) =>
    `${category.name} ${category.english}`.toLocaleLowerCase('ms').includes(query.trim().toLocaleLowerCase('ms')),
  );

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    function close(event: KeyboardEvent) {
      if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus(); }
    }
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    const wide = window.matchMedia('(min-width: 1180px)');
    const resize = () => { setWideScreen(wide.matches); if (wide.matches) setOpen(false); };
    resize();
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', outside);
    wide.addEventListener('change', resize);
    return () => {
      document.removeEventListener('keydown', close);
      document.removeEventListener('pointerdown', outside);
      wide.removeEventListener('change', resize);
    };
  }, [open]);

  return (
    <header className={scrolled ? 'site-header is-scrolled' : 'site-header'} ref={header}>
      <div className="container header-inner">
        <Brand />
        <div className="header-actions">
          <LanguageSwitcher />
          <button
            className="menu-toggle"
            type="button"
            ref={toggle}
            aria-label={open ? tr('Tutup menu', 'Close menu') : tr('Buka menu', 'Open menu')}
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen(!open)}
          >
            <span aria-hidden="true">{open ? <X size={24} /> : <Menu size={24} />}</span>
          </button>
          <button
            className="search-toggle"
            type="button"
            ref={searchToggle}
            aria-label={tr('Cari koleksi', 'Search collections')}
            aria-haspopup="dialog"
            aria-controls="collection-search"
            onClick={() => {
              setOpen(false);
              setQuery('');
              searchDialog.current?.showModal();
              searchInput.current?.focus();
            }}
          >
            <Search size={24} aria-hidden="true" />
          </button>
        </div>
        <nav
          id="main-nav"
          aria-label={tr('Navigasi utama', 'Main navigation')}
          inert={!open && !wideScreen}
          className={open ? 'main-nav is-open' : 'main-nav'}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget) && event.relatedTarget !== toggle.current) setOpen(false);
          }}
        >
          {navItems.map(([id, label]) => (
            <a href={navigationHref(id)} key={id} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      </div>
      <dialog
        id="collection-search"
        className="search-dialog"
        ref={searchDialog}
        aria-labelledby="search-title"
        onClose={() => searchToggle.current?.focus()}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
          ) {
            event.currentTarget.close();
          }
        }}
      >
        <div className="search-heading">
          <h2 id="search-title">{tr('Cari koleksi', 'Search collections')}</h2>
          <button
            className="search-close"
            type="button"
            aria-label={tr('Tutup carian', 'Close search')}
            onClick={() => searchDialog.current?.close()}
          >
            <X size={24} aria-hidden="true" />
          </button>
        </div>
        <label className="sr-only" htmlFor="collection-query">
          {tr('Nama koleksi', 'Collection name')}
        </label>
        <input
          id="collection-query"
          ref={searchInput}
          className="search-input"
          type="search"
          placeholder={tr('Cincin, gelang, rantai…', 'Rings, bracelets, necklaces…')}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          autoComplete="off"
        />
        <p className="search-count" aria-live="polite">
          {matches.length
            ? tr(`${matches.length} kategori ditemui`, `${matches.length} categories found`)
            : tr('Tiada kategori yang sepadan. Cuba cari nama lain.', 'No matching categories. Try another keyword.')}
        </p>
        <ul className="search-results">
          {matches.map((category) => (
            <li key={category.id}>
              <a className="search-result" href={`/koleksi/#${category.id}`} onClick={() => searchDialog.current?.close()}>
                <span>
                  {lang === 'en' ? category.english : category.name}
                  <small>{lang === 'en' ? category.name : category.english}</small>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="search-note">{tr('Pilih kategori untuk lihat rekaannya.', 'Select a category to view its designs.')}</p>
      </dialog>
    </header>
  );
}
