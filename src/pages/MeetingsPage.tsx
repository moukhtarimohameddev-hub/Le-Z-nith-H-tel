import { HOTEL_IMAGES } from '../config/images';
import { useTranslations } from '../i18n/I18nContext';
import { PageHero } from '../components/ui/PageHero';
import { HotelMedia } from '../components/ui/HotelMedia';
import { SectionHeading } from '../components/ui/SectionHeading';
import { CtaBand } from '../components/ui/CtaBand';
import { SeoHead } from '../components/ui/SeoHead';

const PILLARS = ['corporate', 'spaces', 'inquiry'] as const;

export function MeetingsPage() {
  const t = useTranslations('meetings');
  const tCommon = useTranslations('common');

  return (
    <>
      <SeoHead page="meetings" />

      <PageHero
        kicker={t('kicker')}
        title={t('title')}
        subtitle={t('subtitle')}
        mediaSlot={HOTEL_IMAGES.meetingsHero}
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

      <section className="section-space bg-ivory">
        <div className="container-site">
          <SectionHeading title={t('pillarsTitle')} className="mb-14" />

          <div className="grid gap-8 md:grid-cols-3 mb-14">
            {PILLARS.map((key) => (
              <div key={key} className="bg-white border border-hairline p-8">
                <p className="text-xs font-medium tracking-[0.18em] text-gold-dark mb-3 tabular-nums">
                  {t(`pillars.${key}.index`)}
                </p>
                <h3 className="heading-card mb-3">{t(`pillars.${key}.title`)}</h3>
                <p className="text-sm leading-relaxed text-muted">
                  {t(`pillars.${key}.description`)}
                </p>
              </div>
            ))}
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <HotelMedia slot={HOTEL_IMAGES.meetingsHero} aspectClass="aspect-[16/10]" showSlotHint />
            <HotelMedia slot={HOTEL_IMAGES.meetingsDetail} aspectClass="aspect-[16/10]" showSlotHint />
          </div>
        </div>
      </section>

      <CtaBand
        title={t('ctaTitle')}
        description={t('ctaDescription')}
        primaryLabel={tCommon('contactUs')}
        primaryTo="/contact"
        secondaryLabel={tCommon('requestStay')}
        secondaryTo="/reservation"
      />
    </>
  );
}
