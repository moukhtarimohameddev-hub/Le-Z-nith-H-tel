import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HOTEL_CONFIG } from '../../config/hotel';
import { HOTEL_IMAGES } from '../../config/images';
import { useLocale, useTranslations } from '../../i18n/I18nContext';
import { HotelMedia } from '../ui/HotelMedia';

export function Hero() {
  const t = useTranslations('hero');
  const { locale } = useLocale();
  const hasPhoto = Boolean(HOTEL_IMAGES.heroMain.src);

  const scrollToIntro = () => {
    document.getElementById('hotel-intro')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-navy text-white min-h-[82vh] flex items-center pt-[72px] overflow-hidden">
      {/* Verified full-width photograph layer when supplied */}
      {hasPhoto && (
        <>
          <HotelMedia
            slot={HOTEL_IMAGES.heroMain}
            fill
            priority
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-navy-dark/88 via-navy-dark/55 to-navy-dark/35"
            aria-hidden="true"
          />
        </>
      )}

      {/* Clean architectural geometry when official hero photo is pending */}
      {!hasPhoto && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-x-0 bottom-0 h-px bg-gold/35" />
          <div className="hidden lg:block absolute inset-y-0 end-0 w-[38%] border-s border-white/10 bg-navy-dark/40" />
        </div>
      )}

      <div className="container-site relative z-10 py-16 md:py-24">
        <div className={`grid gap-12 items-center ${hasPhoto ? '' : 'lg:grid-cols-12'}`}>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className={hasPhoto ? 'max-w-3xl' : 'lg:col-span-7'}
          >
            <p className="kicker text-gold-soft mb-5">{t('kicker')}</p>
            <h1 className="heading-hero text-white mb-6">{t('title')}</h1>
            <div className="editorial-divider mb-6" aria-hidden="true" />
            <p className="text-lg md:text-xl leading-relaxed text-white/80 max-w-2xl mb-10">
              {t('description')}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link to="/reservation" className="btn-gold">
                {t('primaryCta')}
              </Link>
              <button
                type="button"
                onClick={scrollToIntro}
                className="btn-outline-light"
              >
                {t('secondaryCta')}
              </button>
            </div>

            <p className="mt-10 text-xs tracking-[0.12em] text-white/55">
              {HOTEL_CONFIG.address.street}
            </p>
          </motion.div>

          {!hasPhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <HotelMedia
                slot={HOTEL_IMAGES.heroMain}
                aspectClass="aspect-[4/3]"
                showSlotHint
                className="border-white/15"
              />
              <p className="mt-3 text-xs text-white/50 text-end">
                {HOTEL_IMAGES.heroMain.alt[locale]}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
