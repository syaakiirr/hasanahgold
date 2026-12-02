import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { runOrganicThemeReveal } from '../utils/themeReveal';

export type Language = 'bm' | 'en';

interface LanguageContextType {
  lang: Language;
  setLang: (next: Language, originEl?: HTMLElement | null) => void;
  toggleLang: (originEl?: HTMLElement | null) => void;
  tr: (bm: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'hs-gold-lang';

function applyDocumentTheme(next: Language) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = next === 'bm' ? 'ms' : 'en';
  document.documentElement.setAttribute('data-lang-theme', next);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Always start on 'bm' so SSR/prerendered HTML hydrates without mismatch, then sync localStorage on mount.
  const [lang, setLangState] = useState<Language>('bm');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'bm' || saved === 'en') {
        setLangState(saved);
        applyDocumentTheme(saved);
        return;
      }
    } catch {
      // Ignore storage access errors
    }
    applyDocumentTheme('bm');
  }, []);

  const setLang = useCallback(
    (next: Language, originEl?: HTMLElement | null) => {
      if (next === lang) return;
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      runOrganicThemeReveal(() => {
        flushSync(() => {
          applyDocumentTheme(next);
          setLangState(next);
        });
      }, originEl);
    },
    [lang],
  );

  const toggleLang = useCallback(
    (originEl?: HTMLElement | null) => {
      setLang(lang === 'bm' ? 'en' : 'bm', originEl);
    },
    [lang, setLang],
  );

  const tr = useCallback((bm: string, en: string) => (lang === 'bm' ? bm : en), [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, tr }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
