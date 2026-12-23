'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type SiteLang = 'en' | 'mr' | 'hi';

export const LANGUAGE_OPTIONS: { code: SiteLang; label: string; nativeLabel: string }[] = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'mr', label: 'Marathi', nativeLabel: 'मराठी' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिंदी' },
];

export interface SiteTranslations {
  nav: Record<string, string>;
  emergency: string;
  whatsapp: string;
  menu: string;
  openMenu: string;
  closeMenu: string;
  language: string;
}

const TRANSLATIONS: Record<SiteLang, SiteTranslations> = {
  en: {
    nav: {
      '/': 'Home',
      '/about': 'About Us',
      '/facilities': 'Facilities',
      '/doctors': 'Doctors',
      '/programmes': 'Programmes',
      '/gallery': 'Gallery',
      '/support': 'Support Us',
      '/contact': 'Contact',
    },
    emergency: 'Emergency',
    whatsapp: 'WhatsApp us',
    menu: 'Menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
  },
  mr: {
    nav: {
      '/': 'मुख्यपृष्ठ',
      '/about': 'आमच्याबद्दल',
      '/facilities': 'सुविधा',
      '/doctors': 'डॉक्टर',
      '/programmes': 'कार्यक्रम',
      '/gallery': 'गॅलरी',
      '/support': 'आम्हाला मदत करा',
      '/contact': 'संपर्क',
    },
    emergency: 'आपत्कालीन',
    whatsapp: 'व्हॉट्सअॅप करा',
    menu: 'मेनू',
    openMenu: 'मेनू उघडा',
    closeMenu: 'मेनू बंद करा',
    language: 'भाषा',
  },
  hi: {
    nav: {
      '/': 'होम',
      '/about': 'हमारे बारे में',
      '/facilities': 'सुविधाएं',
      '/doctors': 'डॉक्टर',
      '/programmes': 'कार्यक्रम',
      '/gallery': 'गैलरी',
      '/support': 'हमारा समर्थन करें',
      '/contact': 'संपर्क',
    },
    emergency: 'आपातकालीन',
    whatsapp: 'व्हाट्सएप करें',
    menu: 'मेनू',
    openMenu: 'मेनू खोलें',
    closeMenu: 'मेनू बंद करें',
    language: 'भाषा',
  },
};

const STORAGE_KEY = 'mgrh-lang';

function isSiteLang(value: string | null): value is SiteLang {
  return value === 'en' || value === 'mr' || value === 'hi';
}

interface LanguageContextValue {
  lang: SiteLang;
  setLang: (next: SiteLang) => void;
  t: SiteTranslations;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => undefined,
  t: TRANSLATIONS.en,
});

export function useLanguage() {
  return useContext(LanguageContext);
}

export default function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<SiteLang>('en');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isSiteLang(saved)) {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      /* ignore storage errors */
    }
  }, []);

  const setLang = useCallback((next: SiteLang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore storage errors */
    }
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      t: TRANSLATIONS[lang],
    }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
