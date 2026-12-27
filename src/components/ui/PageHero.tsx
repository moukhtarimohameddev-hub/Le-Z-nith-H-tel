import type { HotelImageSlot } from '../../config/images';
import { HotelMedia } from './HotelMedia';

interface PageHeroProps {
  kicker: string;
  title: string;
  subtitle: string;
  mediaSlot: HotelImageSlot;
}

export function PageHero({ kicker, title, subtitle, mediaSlot }: PageHeroProps) {
  const hasPhoto = Boolean(mediaSlot.src);

  return (
    <section className="relative bg-navy text-white pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {hasPhoto && (
        <>
          <HotelMedia
            slot={mediaSlot}
            fill
            priority
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-navy-dark/85 via-navy-dark/60 to-navy-dark/45"
            aria-hidden="true"
          />
        </>
      )}

      {!hasPhoto && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gold/30"
          aria-hidden="true"
        />
      )}

      <div className="container-site relative z-10">
        <div className="max-w-3xl">
          <p className="kicker text-gold-soft mb-4">{kicker}</p>
          <h1 className="heading-hero text-white mb-6">{title}</h1>
          <div className="editorial-divider mb-6" aria-hidden="true" />
          <p className="text-lg md:text-xl leading-relaxed text-white/80 max-w-2xl">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
