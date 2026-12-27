import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import fr from '../messages/fr.json';
import en from '../messages/en.json';
import ar from '../messages/ar.json';
import { defaultLocale, localeDirs, locales, type Locale } from './config';

type Messages = Record<string, unknown>;

const messageMap: Record<Locale, Messages> = {
  fr: fr as Messages,
  en: en as Messages,
  ar: ar as Messages,
};

interface I18nContextValue {
  locale: Locale;
  dir: 'ltr' | 'rtl';
  setLocale: (locale: Locale) => void;
  t: (namespace: string | undefined, key: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function resolveKey(obj: unknown, path: string): string {
  const parts = path.split('.');
  let current: unknown = obj;
  for (const part of parts) {
    if (current && typeof current === 'object' && part in (current as Record<string, unknown>)) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return path;
    }
  }
  return typeof current === 'string' ? current : path;
}

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return defaultLocale;
  const saved = window.localStorage.getItem('le-zenith-locale');
  if (saved && (locales as readonly string[]).includes(saved)) {
    return saved as Locale;
  }
  return defaultLocale;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);
  const dir = localeDirs[locale];

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem('le-zenith-locale', next);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  const t = useCallback(
    (namespace: string | undefined, key: string) => {
      const fullPath = namespace ? `${namespace}.${key}` : key;
      return resolveKey(messageMap[locale], fullPath);
    },
    [locale]
  );

  return (
    <I18nContext.Provider value={{ locale, dir, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useLocale must be used within I18nProvider');
  return { locale: ctx.locale, dir: ctx.dir, setLocale: ctx.setLocale };
}

export function useTranslations(namespace?: string) {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useTranslations must be used within I18nProvider');
  return useCallback((key: string) => ctx.t(namespace, key), [ctx, namespace]);
}
