import { Link } from 'react-router-dom';
import { ArrowRightIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';
import { HOTEL_IMAGES } from '../../config/images';
import { useLocale, useTranslations } from '../../i18n/I18nContext';
import { HotelMedia } from '../ui/HotelMedia';
import { SectionHeading } from '../ui/SectionHeading';

const PREVIEW_SLOTS = [
  { key: 'slot1', media: HOTEL_IMAGES.roomSlotA },
  { key: 'slot2', media: HOTEL_IMAGES.roomSlotB },
  { key: 'slot3', media: HOTEL_IMAGES.roomSlotC },
] as const;

export function RoomsPreview() {
  const tHome = useTranslations('home.rooms');
  const tRooms = useTranslations('rooms');
  const { dir } = useLocale();
  const ArrowIcon = dir === 'rtl' ? ArrowLeftIcon : ArrowRightIcon;

  return (
    <section className="section-space bg-white border-y border-hairline">
      <div className="container-site">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <SectionHeading
            kicker={tHome('kicker')}
            title={tHome('title')}
            description={tHome('description')}
          />
          <Link to="/rooms" className="btn-outline-navy self-start md:self-auto">
            {tHome('cta')}
          </Link>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          {PREVIEW_SLOTS.map(({ key, media }) => (
            <Link key={key} to="/rooms" className="group block">
              <HotelMedia
                slot={media}
                aspectClass="aspect-[4/3]"
                compact
                className="transition-opacity duration-300 group-hover:opacity-90"
              />
              <div className="pt-5 border-b border-hairline pb-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs tracking-[0.14em] text-gold-dark mb-1.5 tabular-nums">
                    {tRooms(`slots.${key}.index`)} · {tRooms('statusLabel')}
                  </p>
                  <h3 className="heading-card group-hover:text-gold-dark transition-colors">
                    {tRooms(`slots.${key}.title`)}
                  </h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {tRooms(`slots.${key}.priceLabel`)}
                  </p>
                </div>
                <ArrowIcon
                  className="w-5 h-5 text-navy/50 group-hover:text-gold-dark shrink-0 mt-1 transition-colors"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
