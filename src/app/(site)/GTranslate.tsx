'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import styles from './layout.module.css';

declare global {
  interface Window {
    gtranslateSettings?: {
      default_language: string;
      native_language_names?: boolean;
      languages: string[];
      wrapper_selector: string;
      detect_browser_language?: boolean;
    };
    doGTranslate?: (langPair: string) => void;
    __mgrhDomPatchApplied?: boolean;
  }
}

const GT_LANG_OPTIONS = [
  { code: 'en', label: 'English' },
  { code: 'mr', label: 'मराठी' },
  { code: 'hi', label: 'हिंदी' },
] as const;

const ALLOWED_LANGS = new Set(['en', 'mr', 'hi']);

function getCookieLang(): string {
  if (typeof document === 'undefined') return 'en';
  const match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]*)/);
  if (!match) return 'en';
  const decoded = decodeURIComponent(match[1]);
  const parts = decoded.split('/').filter(Boolean);
  const target = parts[parts.length - 1];
  return target && ALLOWED_LANGS.has(target) ? target : 'en';
}

function getWidgetSelect(): HTMLSelectElement | null {
  if (typeof document === 'undefined') return null;
  return document.querySelector<HTMLSelectElement>('.gtranslate_wrapper select');
}

function applyGTranslateLanguage(code: string) {
  const safeCode = ALLOWED_LANGS.has(code) ? code : 'en';
  const pair = `en|${safeCode}`;
  const select = getWidgetSelect();
  if (select) {
    select.value = pair;
    select.dispatchEvent(new Event('change', { bubbles: true }));
    return;
  }
  if (typeof window.doGTranslate === 'function') {
    window.doGTranslate(pair);
  }
}

function installGoogleTranslateDomGuard() {
  if (typeof window === 'undefined' || window.__mgrhDomPatchApplied) return;
  window.__mgrhDomPatchApplied = true;

  const originalRemoveChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(child: T): T {
    if (child.parentNode !== this) {
      return child;
    }
    return originalRemoveChild.call(this, child) as T;
  };

  const originalInsertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(
    newNode: T,
    referenceNode: Node | null,
  ): T {
    if (referenceNode && referenceNode.parentNode !== this) {
      return newNode;
    }
    return originalInsertBefore.call(this, newNode, referenceNode) as T;
  };
}

/**
 * Loads the free GTranslate dropdown widget on public (site) pages only.
 * Never mount this inside /admin.
 */
export default function GTranslate() {
  const pathname = usePathname();

  useEffect(() => {
    installGoogleTranslateDomGuard();
  }, []);

  // Keep translation applied and the dropdown synced across client-side navigations.
  useEffect(() => {
    const lang = getCookieLang();
    const timer = window.setTimeout(() => {
      const select = getWidgetSelect();
      if (select && select.value !== `en|${lang}` && lang !== 'en') {
        select.value = `en|${lang}`;
      }
      if (lang !== 'en' && typeof window.doGTranslate === 'function') {
        window.doGTranslate(`en|${lang}`);
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      <Script id="gtranslate-settings" strategy="afterInteractive">
        {`
          window.gtranslateSettings = {
            "default_language": "en",
            "native_language_names": true,
            "languages": ["en", "mr", "hi"],
            "wrapper_selector": ".gtranslate_wrapper",
            "detect_browser_language": false
          };
        `}
      </Script>
      <Script
        id="gtranslate-dropdown"
        src="https://cdn.gtranslate.net/widgets/latest/dropdown.js"
        strategy="afterInteractive"
      />
    </>
  );
}

/**
 * Mobile-menu mirror synced with the single live GTranslate dropdown widget
 * so switching languages works identically on desktop and inside the mobile drawer.
 */
export function GTranslateMobileSelect({ onChanged }: { onChanged?: () => void }) {
  const [selected, setSelected] = useState<string>('en');

  useEffect(() => {
    const sync = () => {
      const widget = getWidgetSelect();
      if (widget && widget.value) {
        const [, target] = widget.value.split('|');
        if (target && ALLOWED_LANGS.has(target)) {
          setSelected(target);
          return;
        }
      }
      setSelected(getCookieLang());
    };
    sync();

    const onDocChange = (event: Event) => {
      const target = event.target;
      if (target instanceof HTMLSelectElement && target.closest('.gtranslate_wrapper')) {
        const [, code] = target.value.split('|');
        if (code && ALLOWED_LANGS.has(code)) {
          setSelected(code);
        }
      }
    };
    document.addEventListener('change', onDocChange);
    return () => document.removeEventListener('change', onDocChange);
  }, []);

  return (
    <div className={`${styles.gtMobileRow} notranslate`}>
      <label htmlFor="gt-mobile-select" className={styles.gtMobileLabel}>
        <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx={12} cy={12} r={9.5} />
          <path d="M2.5 12h19M12 2.5a14.5 14.5 0 0 1 0 19M12 2.5a14.5 14.5 0 0 0 0 19" />
        </svg>
        <span>Language</span>
      </label>
      <select
        id="gt-mobile-select"
        className={styles.gtMobileSelect}
        aria-label="Language"
        value={selected}
        onChange={(event) => {
          const next = event.target.value;
          setSelected(next);
          applyGTranslateLanguage(next);
          onChanged?.();
        }}
      >
        {GT_LANG_OPTIONS.map((option) => (
          <option key={option.code} value={option.code}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
