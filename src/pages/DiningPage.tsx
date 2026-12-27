import { HOTEL_IMAGES } from '../config/images';
import { useTranslations } from '../i18n/I18nContext';
import { PageHero } from '../components/ui/PageHero';
import { HotelMedia } from '../components/ui/HotelMedia';
import { CtaBand } from '../components/ui/CtaBand';
import { SeoHead } from '../components/ui/SeoHead';

export function DiningPage() {
  const t = useTranslations('dining');
  const tCommon = useTranslations('common');

  const spaces = [
    { key: 'restaurant', media: HOTEL_IMAGES.diningHero },
    { key: 'bar', media: HOTEL_IMAGES.diningDetail },
  ] as const;

  return (
    <>
      <SeoHead page="dining" />

      <PageHero
        kicker={t('kicker')}
        title={t('title')}
        subtitle={t('subtitle')}
        mediaSlot={HOTEL_IMAGES.diningHero}
      />

      <section className="section-space-compact bg-white border-b border-hairline">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <p className="lg:col-span-7 text-lg md:text-xl font-serif leading-relaxed text-navy">
              {t('intro')}
            </p>
            <div className="lg:col-span-5 p-6 bg-ivory border border-hairline">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-gold-dark mb-2">
                {t('noticeTitle')}
              </p>
              <p className="text-sm leading-relaxed text-muted">{t('noticeBody')}</p>
            </div>
          </div>
        </div>
      </section>

      {spaces.map(({ key, media }, index) => (
        <section
          key={key}
          className={`section-space-compact border-b border-hairline ${
            index % 2 === 0 ? 'bg-ivory' : 'bg-white'
          }`}
        >
          <div className="container-site">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <HotelMedia slot={media} aspectClass="aspect-[4/3]" showSlotHint />
              </div>

              <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <p className="kicker mb-3">{t(`sections.${key}.kicker`)}</p>
                <h2 className="heading-section mb-5">{t(`sections.${key}.title`)}</h2>
                <div className="editorial-divider mb-6" aria-hidden="true" />
                <p className="lead-text mb-8">{t(`sections.${key}.description`)}</p>
                <div className="inline-block px-5 py-3 bg-ivory border border-hairline text-sm text-navy">
                  {t(`sections.${key}.hours`)}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <CtaBand
        title={t('ctaTitle')}
        description={t('ctaDescription')}
        primaryLabel={t('ctaButton')}
        primaryTo="/contact"
        secondaryLabel={tCommon('requestStay')}
        secondaryTo="/reservation"
      />
    </>
  );
}
