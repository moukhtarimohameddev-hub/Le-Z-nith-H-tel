import { Link } from 'react-router-dom';
import { HOTEL_CONFIG } from '../../config/hotel';
import { FOOTER_NAV } from '../../config/navigation';
import { useTranslations } from '../../i18n/I18nContext';
import { Logo } from '../ui/Logo';

export function Footer() {
  const tFooter = useTranslations('footer');
  const tNav = useTranslations('nav');
  const tCommon = useTranslations('common');

  return (
    <footer className="bg-navy-dark text-white border-t border-white/10">
      <div className="container-site py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-block">
              <Logo variant="light" layout="full" />
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70">
              {tFooter('tagline')}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={HOTEL_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light py-2.5 px-5 text-xs"
              >
                {tCommon('whatsapp')}
              </a>
              <a
                href={HOTEL_CONFIG.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2.5 text-xs font-medium text-gold-soft hover:text-white transition-colors"
              >
                {tCommon('viewOnMap')}
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-gold-soft mb-5">
              {tFooter('navigation')}
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              {FOOTER_NAV.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="hover:text-white transition-colors"
                  >
                    {tNav(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4">
            <h3 className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-gold-soft mb-5">
              {tFooter('contact')}
            </h3>
            <address className="not-italic space-y-3 text-sm text-white/75 leading-relaxed">
              <p>
                {HOTEL_CONFIG.address.street}
                <br />
                {HOTEL_CONFIG.address.city}, {HOTEL_CONFIG.address.country}
              </p>
              <p className="pt-2">
                <a
                  href={HOTEL_CONFIG.contact.phoneHref}
                  dir="ltr"
                  className="inline-block hover:text-white transition-colors tabular-nums"
                >
                  {HOTEL_CONFIG.contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={HOTEL_CONFIG.contact.emailHref}
                  dir="ltr"
                  className="inline-block hover:text-white transition-colors"
                >
                  {HOTEL_CONFIG.contact.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-white/55">
          <p>{tFooter('rights')}</p>
          <p>{tFooter('note')}</p>
        </div>
      </div>
    </footer>
  );
}
