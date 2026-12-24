'use client';

import {
  createContext,
  useContext,
  type ReactNode,
} from 'react';

export type SiteLang = 'en' | 'mr' | 'hi';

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

interface LanguageContextValue {
  t: SiteTranslations;
}

const LanguageContext = createContext<LanguageContextValue>({
  t: TRANSLATIONS.en,
});
const ENGLISH_LANGUAGE_CONTEXT: LanguageContextValue = { t: TRANSLATIONS.en };

export function useLanguage() {
  return useContext(LanguageContext);
}

export default function LanguageProvider({ children }: { children: ReactNode }) {
  return (
    <LanguageContext.Provider value={ENGLISH_LANGUAGE_CONTEXT}>
      {children}
    </LanguageContext.Provider>
  );
}
