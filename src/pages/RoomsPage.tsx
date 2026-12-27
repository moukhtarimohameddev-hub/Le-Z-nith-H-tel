import { Link } from 'react-router-dom';
import { HOTEL_IMAGES } from '../config/images';
import { useTranslations } from '../i18n/I18nContext';
import { PageHero } from '../components/ui/PageHero';
import { HotelMedia } from '../components/ui/HotelMedia';
import { CtaBand } from '../components/ui/CtaBand';
import { SeoHead } from '../components/ui/SeoHead';

const ROOM_SLOTS = [
  { key: 'slot1', media: HOTEL_IMAGES.roomSlotA },
  { key: 'slot2', media: HOTEL_IMAGES.roomSlotB },
  { key: 'slot3', media: HOTEL_IMAGES.roomSlotC },
] as const;

export function RoomsPage() {
  const t = useTranslations('rooms');
  const tCommon = useTranslations('common');

  return (
    <>
      <SeoHead page="rooms" />

      <PageHero
        kicker={t('kicker')}
        title={t('title')}
        subtitle={t('subtitle')}
        mediaSlot={HOTEL_IMAGES.roomsHero}
      />

      {/* Introduction & Editorial Verification Notice */}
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

      {/* Editable Room Slots */}
      <section className="bg-ivory">
        {ROOM_SLOTS.map(({ key, media }, index) => (
          <div
            key={key}
            className={`section-space-compact border-b border-hairline ${
              index % 2 === 1 ? 'bg-white' : 'bg-ivory'
            }`}
          >
            <div className="container-site">
              <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
                <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <HotelMedia slot={media} aspectClass="aspect-[4/3]" showSlotHint />
                </div>

                <div className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <p className="kicker mb-3 tabular-nums">
                    {t(`slots.${key}.index`)} · {t('statusLabel')}
                  </p>
                  <h2 className="heading-section mb-5">{t(`slots.${key}.title`)}</h2>
                  <div className="editorial-divider mb-6" aria-hidden="true" />
                  <p className="lead-text mb-6">{t(`slots.${key}.description`)}</p>

                  <div className="border-t border-hairline pt-5 mb-8 space-y-2 text-sm text-muted">
                    <p>{t(`slots.${key}.amenitiesLabel`)}</p>
                    <p className="text-navy font-medium">{t(`slots.${key}.priceLabel`)}</p>
                  </div>

                  <Link to="/reservation" className="btn-primary">
                    {t('cta')}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      <CtaBand
        title={t('inquiryBanner.title')}
        description={t('inquiryBanner.description')}
        primaryLabel={t('cta')}
        primaryTo="/reservation"
        secondaryLabel={tCommon('contactUs')}
        secondaryTo="/contact"
      />
    </>
  );
}
