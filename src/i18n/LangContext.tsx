import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { translations } from './translations';
import type { Lang, Translations } from './translations';
import { langOf, pathOf, titles } from '../seo';

interface LangContextType {
  lang: Lang;
  t: Translations;
  toggle: () => void;
}

const LangContext = createContext<LangContextType | null>(null);

/** La langue vient de l'adresse : français sur « / », anglais sur « /en ». */
export function LangProvider({ children, initial }: { children: ReactNode; initial?: Lang }) {
  const [lang, setLang] = useState<Lang>(() => initial ?? langOf(window.location.pathname));

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = titles[lang];
  }, [lang]);

  const toggle = () => {
    const next: Lang = lang === 'en' ? 'fr' : 'en';
    // Le choix du visiteur passe avant la langue de son navigateur (voir vercel.json).
    document.cookie = `lang=${next}; path=/; max-age=31536000; samesite=lax`;
    window.history.replaceState(null, '', pathOf(next) + window.location.hash);
    setLang(next);
  };

  return (
    <LangContext.Provider value={{ lang, t: translations[lang], toggle }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}
