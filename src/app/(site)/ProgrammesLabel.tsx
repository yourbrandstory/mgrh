'use client';

import { useEffect, useState } from 'react';

function readActiveGTranslateLang(): string {
  if (typeof document === 'undefined') return 'en';
  const select = document.querySelector<HTMLSelectElement>('.gtranslate_wrapper select');
  if (select && select.value) {
    const [, code] = select.value.split('|');
    if (code === 'hi' || code === 'mr' || code === 'en') return code;
  }
  const match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]*)/);
  if (match) {
    const parts = decodeURIComponent(match[1]).split('/').filter(Boolean);
    const target = parts[parts.length - 1];
    if (target === 'hi' || target === 'mr' || target === 'en') return target;
  }
  return 'en';
}

export default function ProgrammesLabel() {
  const [lang, setLang] = useState<string>('en');

  useEffect(() => {
    const sync = () => setLang(readActiveGTranslateLang());
    sync();

    const onChange = (event: Event) => {
      const target = event.target;
      if (!(target instanceof HTMLSelectElement)) return;
      if (target.id === 'gt-mobile-select') {
        const next = target.value;
        setLang(next === 'hi' || next === 'mr' ? next : 'en');
        return;
      }
      if (target.closest('.gtranslate_wrapper')) {
        const [, code] = target.value.split('|');
        setLang(code === 'hi' || code === 'mr' ? code : 'en');
      }
    };

    document.addEventListener('change', onChange);
    return () => document.removeEventListener('change', onChange);
  }, []);

  const label = lang === 'hi' || lang === 'mr' ? 'कार्यक्रम' : 'Programmes';
  return <span className="notranslate">{label}</span>;
}
