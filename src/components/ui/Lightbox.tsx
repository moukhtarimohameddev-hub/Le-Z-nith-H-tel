import { useEffect } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, XMarkIcon } from '@heroicons/react/24/outline';
import type { HotelImageSlot } from '../../config/images';
import { useLocale, useTranslations } from '../../i18n/I18nContext';
import { HotelMedia } from './HotelMedia';

interface LightboxProps {
  items: HotelImageSlot[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function Lightbox({ items, activeIndex, onClose, onPrev, onNext }: LightboxProps) {
  const { locale, dir } = useLocale();
  const tCommon = useTranslations('common');

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        if (dir === 'rtl') onPrev();
        else onNext();
      }
      if (e.key === 'ArrowLeft') {
        if (dir === 'rtl') onNext();
        else onPrev();
      }
    };

    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex, dir, onClose, onNext, onPrev]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const activeItem = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.label[locale]}
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-dark/95 p-4 sm:p-8"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={tCommon('close')}
        className="absolute top-5 end-5 z-10 p-2.5 text-white/80 hover:text-white border border-white/20 hover:border-white/50 transition-colors cursor-pointer"
      >
        <XMarkIcon className="w-6 h-6" />
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            aria-label={tCommon('previous')}
            className="absolute start-4 sm:start-6 top-1/2 -translate-y-1/2 z-10 p-3 text-white/80 hover:text-white border border-white/20 hover:border-white/50 transition-colors cursor-pointer"
          >
            {dir === 'rtl' ? (
              <ChevronRightIcon className="w-6 h-6" />
            ) : (
              <ChevronLeftIcon className="w-6 h-6" />
            )}
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label={tCommon('next')}
            className="absolute end-4 sm:end-6 top-1/2 -translate-y-1/2 z-10 p-3 text-white/80 hover:text-white border border-white/20 hover:border-white/50 transition-colors cursor-pointer"
          >
            {dir === 'rtl' ? (
              <ChevronLeftIcon className="w-6 h-6" />
            ) : (
              <ChevronRightIcon className="w-6 h-6" />
            )}
          </button>
        </>
      )}

      <div
        className="w-full max-w-4xl mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <HotelMedia slot={activeItem} aspectClass="aspect-[16/10]" showSlotHint />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-white/80">
          <span className="font-serif text-lg text-white">{activeItem.label[locale]}</span>
          <span className="tabular-nums text-white/60">
            {activeIndex + 1} / {items.length}
          </span>
        </div>
      </div>
    </div>
  );
}
