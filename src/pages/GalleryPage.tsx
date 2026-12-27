import { useState, useMemo } from 'react';
import { GALLERY_ITEMS, HOTEL_IMAGES, type MediaCategory } from '../config/images';
import { useLocale, useTranslations } from '../i18n/I18nContext';
import { PageHero } from '../components/ui/PageHero';
import { HotelMedia } from '../components/ui/HotelMedia';
import { Lightbox } from '../components/ui/Lightbox';
import { SeoHead } from '../components/ui/SeoHead';

type FilterValue = 'all' | MediaCategory;
const FILTERS: FilterValue[] = ['all', 'hotel', 'rooms', 'dining', 'spa', 'meetings'];

export function GalleryPage() {
  const t = useTranslations('gallery');
  const { locale } = useLocale();
  const [filter, setFilter] = useState<FilterValue>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (filter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  const handleFilterChange = (next: FilterValue) => {
    setFilter(next);
    setActiveIndex(null);
  };

  return (
    <>
      <SeoHead page="gallery" />

      <PageHero
        kicker={t('kicker')}
        title={t('title')}
        subtitle={t('subtitle')}
        mediaSlot={HOTEL_IMAGES.heroMain}
      />

      <section className="section-space-compact bg-white border-b border-hairline">
        <div className="container-site">
          <p className="max-w-3xl text-base md:text-lg leading-relaxed text-muted mb-10">
            {t('intro')}
          </p>

          {/* Interactive Category Filter Controls */}
          <div
            role="group"
            aria-label={t('title')}
            className="flex flex-wrap items-center gap-2 border-b border-hairline pb-4"
          >
            {FILTERS.map((value) => {
              const isActive = filter === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => handleFilterChange(value)}
                  aria-pressed={isActive}
                  className={`px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-navy text-white'
                      : 'text-charcoal/75 hover:text-navy hover:bg-ivory'
                  }`}
                >
                  {t(`filters.${value}`)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-space bg-ivory">
        <div className="container-site">
          {filteredItems.length === 0 ? (
            <p className="text-center text-muted py-12">{t('emptyCategory')}</p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((slot, index) => (
                <figure key={slot.id} className="group">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className="block w-full text-start cursor-pointer focus-visible:outline-gold"
                    aria-label={slot.label[locale]}
                  >
                    <HotelMedia
                      slot={slot}
                      aspectClass="aspect-[4/3]"
                      showSlotHint
                      className="transition-opacity duration-300 group-hover:opacity-90"
                    />
                  </button>
                  <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-b border-hairline pb-3">
                    <span className="font-serif text-lg text-navy">{slot.label[locale]}</span>
                    <span className="text-xs text-muted uppercase tracking-[0.1em]">
                      {t(`filters.${slot.category}`)}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>

      <Lightbox
        items={filteredItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onPrev={() =>
          setActiveIndex((prev) =>
            prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
          )
        }
        onNext={() =>
          setActiveIndex((prev) =>
            prev === null ? null : (prev + 1) % filteredItems.length
          )
        }
      />
    </>
  );
}
