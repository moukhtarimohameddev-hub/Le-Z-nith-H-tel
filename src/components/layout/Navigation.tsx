import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { PRIMARY_NAV } from '../../config/navigation';
import { locales, localeLabels, localeNames } from '../../i18n/config';
import { useLocale, useTranslations } from '../../i18n/I18nContext';
import { Logo } from '../ui/Logo';

export function Navigation() {
  const t = useTranslations('nav');
  const tCommon = useTranslations('common');
  const { pathname } = useLocation();
  const { locale: currentLocale, setLocale } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const useSolidSurface = isScrolled || isOpen;

  const shortLabelKey = (key: string) => {
    if (key === 'rooms') return 'roomsShort';
    if (key === 'wellness') return 'wellnessShort';
    if (key === 'meetings') return 'meetingsShort';
    return key;
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        useSolidSurface
          ? 'bg-white border-b border-hairline text-navy'
          : 'bg-navy-dark/55 backdrop-blur-sm border-b border-white/10 text-white'
      }`}
    >
      <div className="container-site">
        <div className="flex items-center justify-between gap-6 lg:gap-8 h-[72px]">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link to="/" aria-label="Le Zénith Hôtel & Spa" className="shrink-0">
            <Logo variant={useSolidSurface ? 'dark' : 'light'} />
          </Link>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {PRIMARY_NAV.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative py-1 text-sm font-medium tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    useSolidSurface
                      ? isActive
                        ? 'text-navy'
                        : 'text-charcoal/75 hover:text-navy'
                      : isActive
                        ? 'text-white'
                        : 'text-white/80 hover:text-white'
                  }`}
                >
                  {t(shortLabelKey(item.key))}
                  {isActive && (
                    <span
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-gold"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Language selector + 1 primary action */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <div
              role="group"
              aria-label={tCommon('changeLanguage')}
              className="flex items-center gap-2 text-xs font-medium tracking-[0.08em]"
            >
              {locales.map((loc, idx) => (
                <span key={loc} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className={useSolidSurface ? 'text-hairline' : 'text-white/25'}
                    >
                      /
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setLocale(loc)}
                    aria-pressed={currentLocale === loc}
                    title={localeNames[loc]}
                    className={`cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                      currentLocale === loc
                        ? 'text-gold-dark font-semibold'
                        : useSolidSurface
                          ? 'text-muted hover:text-navy'
                          : 'text-white/65 hover:text-white'
                    } ${currentLocale === loc && !useSolidSurface ? 'text-gold-soft' : ''}`}
                  >
                    {localeLabels[loc]}
                  </button>
                </span>
              ))}
            </div>

            <Link
              to="/reservation"
              className={
                useSolidSurface
                  ? 'px-5 py-2.5 bg-navy text-white text-sm font-medium tracking-[0.04em] hover:bg-navy-light transition-colors whitespace-nowrap shrink-0'
                  : 'px-5 py-2.5 bg-gold text-navy-dark text-sm font-medium tracking-[0.04em] hover:bg-gold-soft transition-colors whitespace-nowrap shrink-0'
              }
            >
              {t('reservation')}
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? tCommon('closeMenu') : tCommon('openMenu')}
            aria-expanded={isOpen}
            className={`lg:hidden p-2 cursor-pointer transition-colors ${
              useSolidSurface ? 'text-navy' : 'text-white'
            }`}
          >
            {isOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-hairline text-navy">
          <div className="container-site py-6 flex flex-col gap-1">
            {PRIMARY_NAV.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`py-3 text-base font-medium border-b border-hairline/60 transition-colors ${
                  pathname === item.path ? 'text-navy font-semibold' : 'text-charcoal/80'
                }`}
              >
                {t(item.key)}
              </Link>
            ))}
            <Link
              to="/contact"
              className={`py-3 text-base font-medium border-b border-hairline/60 transition-colors ${
                pathname === '/contact' ? 'text-navy font-semibold' : 'text-charcoal/80'
              }`}
            >
              {t('contact')}
            </Link>

            <div className="flex items-center justify-between pt-5">
              <div className="flex items-center gap-4">
                {locales.map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => setLocale(loc)}
                    aria-pressed={currentLocale === loc}
                    className={`text-sm font-medium cursor-pointer ${
                      currentLocale === loc ? 'text-navy underline underline-offset-4' : 'text-muted'
                    }`}
                  >
                    {localeNames[loc]}
                  </button>
                ))}
              </div>
              <Link to="/reservation" className="btn-primary py-2.5 px-5">
                {t('reservation')}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
