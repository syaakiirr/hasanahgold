import { useLanguage, type Language } from '../contexts/LanguageContext';

export default function LanguageSwitcher() {
  const { lang, setLang, tr } = useLanguage();

  return (
    <div
      className="lang-switcher"
      role="group"
      aria-label={tr('Pilih bahasa & tema', 'Switch language & theme')}
    >
      {(['bm', 'en'] as const).map((code: Language) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            className={`lang-btn${active ? ' is-active' : ''}`}
            aria-pressed={active}
            onClick={(e) => setLang(code, e.currentTarget)}
            title={code === 'bm' ? 'Bahasa Melayu (Tema Klasik)' : 'English (Pink Logo Theme)'}
          >
            {code === 'bm' ? 'BM' : 'ENG'}
          </button>
        );
      })}
    </div>
  );
}
