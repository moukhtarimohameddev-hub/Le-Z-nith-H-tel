import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HOTEL_CONFIG } from '../../config/hotel';
import { localeOgCodes } from '../../i18n/config';
import { useLocale, useTranslations } from '../../i18n/I18nContext';

type SeoKey = 'home' | 'rooms' | 'dining' | 'wellness' | 'meetings' | 'gallery' | 'contact' | 'reservation';

interface SeoHeadProps {
  page: SeoKey;
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, value: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

export function SeoHead({ page }: SeoHeadProps) {
  const { locale } = useLocale();
  const { pathname } = useLocation();
  const t = useTranslations(`seo.${page}`);

  useEffect(() => {
    const title = t('title');
    const description = t('description');

    document.title = title;
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:locale"]', 'property', 'og:locale', localeOgCodes[locale]);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    if (HOTEL_CONFIG.productionUrl) {
      const canonicalUrl = `${HOTEL_CONFIG.productionUrl.replace(/\/$/, '')}${pathname}`;
      let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalUrl);
      setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    }
  }, [locale, pathname, t]);

  return null;
}
