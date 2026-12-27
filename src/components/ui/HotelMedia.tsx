import { useState } from 'react';
import { PhotoIcon } from '@heroicons/react/24/outline';
import type { HotelImageSlot } from '../../config/images';
import { useLocale, useTranslations } from '../../i18n/I18nContext';

interface HotelMediaProps {
  slot: HotelImageSlot;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
  showSlotHint?: boolean;
  compact?: boolean;
  fill?: boolean;
}

const TONE_CLASSES: Record<HotelImageSlot['tone'], string> = {
  navy: 'bg-navy text-white border-white/15',
  ivory: 'bg-ivory-dark text-navy border-hairline',
  charcoal: 'bg-charcoal text-white border-white/15',
};

const ASPECT_CLASSES: Record<HotelImageSlot['aspect'], string> = {
  '16/9': 'aspect-video',
  '4/3': 'aspect-[4/3]',
  '3/4': 'aspect-[3/4]',
  '16/10': 'aspect-[16/10]',
  '1/1': 'aspect-square',
};

export function HotelMedia({
  slot,
  className = '',
  aspectClass,
  priority = false,
  showSlotHint = false,
  compact = false,
  fill = false,
}: HotelMediaProps) {
  const { locale } = useLocale();
  const tCommon = useTranslations('common');
  const [hasError, setHasError] = useState(false);

  const resolvedAspect = fill ? '' : aspectClass ?? ASPECT_CLASSES[slot.aspect];
  const positionClass = fill ? 'absolute inset-0 h-full w-full' : 'relative';
  const shouldShowImage = Boolean(slot.src) && !hasError;

  if (shouldShowImage && slot.src) {
    return (
      <div className={`${positionClass} overflow-hidden ${resolvedAspect} bg-navy-dark ${className}`}>
        <img
          src={slot.src}
          alt={slot.alt[locale]}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          onError={() => setHasError(true)}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out"
        />
      </div>
    );
  }

  const isLightText = slot.tone === 'navy' || slot.tone === 'charcoal';

  return (
    <div
      role="img"
      aria-label={slot.alt[locale]}
      className={`relative overflow-hidden border ${TONE_CLASSES[slot.tone]} ${resolvedAspect} ${className}`}
    >
      {/* Subtle architectural hairline frame */}
      <div
        className={`pointer-events-none absolute inset-4 sm:inset-6 border ${
          isLightText ? 'border-gold/25' : 'border-navy/12'
        }`}
        aria-hidden="true"
      />

      {/* Centered neutral architectural marker */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center">
        <PhotoIcon
          className={`mb-3 h-7 w-7 stroke-[1.1] ${isLightText ? 'text-gold/80' : 'text-gold-dark'}`}
          aria-hidden="true"
        />
        <span
          className={`font-serif text-lg sm:text-xl leading-snug ${
            isLightText ? 'text-white' : 'text-navy'
          }`}
        >
          {slot.label[locale]}
        </span>
        {!compact && (
          <span
            className={`mt-2 text-xs tracking-[0.14em] uppercase ${
              isLightText ? 'text-white/60' : 'text-muted'
            }`}
          >
            {tCommon('officialVisualPending')}
          </span>
        )}
        {showSlotHint && (
          <span
            dir="ltr"
            className={`mt-2 text-[11px] font-mono ${
              isLightText ? 'text-gold-soft/80' : 'text-navy/60'
            }`}
          >
            public{slot.suggestedFile}
          </span>
        )}
      </div>
    </div>
  );
}
