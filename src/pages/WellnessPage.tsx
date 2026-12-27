import { HOTEL_IMAGES } from '../config/images';
import { useTranslations } from '../i18n/I18nContext';
import { PageHero } from '../components/ui/PageHero';
import { HotelMedia } from '../components/ui/HotelMedia';
import { SectionHeading } from '../components/ui/SectionHeading';
import { CtaBand } from '../components/ui/CtaBand';
import { SeoHead } from '../components/ui/SeoHead';

export function WellnessPage() {
  const t = useTranslations('wellness');
  const tCommon = useTranslations('common');

  return (
    <>
      <SeoHead page="wellness" />

      <PageHero
        kicker={t('kicker')}
        title={t('title')}
        subtitle={t('subtitle')}
        mediaSlot={HOTEL_IMAGES.spaHero}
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

      {/* Verified Facilities */}
      <section className="section-space bg-ivory">
        <div className="container-site">
          <SectionHeading
            title={t('facilitiesTitle')}
            align="center"
            className="mb-14"
          />

          <div className="grid gap-12 lg:grid-cols-2">
            <article className="bg-white border border-hairline">
              <HotelMedia slot={HOTEL_IMAGES.spaHero} aspectClass="aspect-[16/10]" showSlotHint />
              <div className="p-8 md:p-10">
                <h3 className="heading-card mb-4">{t('facilities.pool.title')}</h3>
                <p className="text-sm md:text-base leading-relaxed text-muted">
                  {t('facilities.pool.description')}
                </p>
              </div>
            </article>

            <article className="bg-white border border-hairline">
              <HotelMedia slot={HOTEL_IMAGES.spaDetail} aspectClass="aspect-[16/10]" showSlotHint />
              <div className="p-8 md:p-10">
                <h3 className="heading-card mb-4">{t('facilities.spa.title')}</h3>
                <p className="text-sm md:text-base leading-relaxed text-muted">
                  {t('facilities.spa.description')}
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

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
