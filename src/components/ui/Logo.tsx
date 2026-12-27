import { useId } from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  layout?: 'compact' | 'full';
  className?: string;
}

function CrestMark({ size = 34 }: { size?: number }) {
  const gradId = `zenith-gold-${useId().replace(/:/g, '')}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient id={gradId} x1="16" y1="10" x2="104" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EAD8AB" />
          <stop offset="48%" stopColor="#C5A46D" />
          <stop offset="100%" stopColor="#9B793D" />
        </linearGradient>
      </defs>
      {/* Heritage Moroccan scalloped medallion */}
      <path
        d="M60 6 C66.8 6 71.5 12.6 78.2 15.4 C84.9 18.2 92.5 16.6 97.4 21.6 C102.4 26.5 100.8 34.1 103.6 40.8 C106.4 47.5 114 53.2 114 60 C114 66.8 106.4 72.5 103.6 79.2 C100.8 85.9 102.4 93.5 97.4 98.4 C92.5 103.4 84.9 101.8 78.2 104.6 C71.5 107.4 66.8 114 60 114 C53.2 114 48.5 107.4 41.8 104.6 C35.1 101.8 27.5 103.4 22.6 98.4 C17.6 93.5 19.2 85.9 16.4 79.2 C13.6 72.5 6 66.8 6 60 C6 53.2 13.6 47.5 16.4 40.8 C19.2 34.1 17.6 26.5 22.6 21.6 C27.5 16.6 35.1 18.2 41.8 15.4 C48.5 12.6 53.2 6 60 6 Z"
        fill={`url(#${gradId})`}
      />
      <circle cx="60" cy="60" r="43" fill="none" stroke="#14243A" strokeOpacity="0.28" strokeWidth="1.2" />
      <text
        x="59"
        y="74"
        textAnchor="middle"
        fill="#14243A"
        fontFamily="'Cormorant Garamond', Georgia, 'Times New Roman', serif"
        fontStyle="italic"
        fontWeight="600"
        fontSize="44"
        letterSpacing="-3.5"
      >
        ZH
      </text>
    </svg>
  );
}

export function Logo({ variant = 'dark', layout = 'compact', className = '' }: LogoProps) {
  const isLight = variant === 'light';
  const textColor = isLight ? 'text-white' : 'text-navy';
  const goldAccent = isLight ? 'text-gold-soft' : 'text-gold-dark';

  if (layout === 'full') {
    return (
      <div className={`inline-flex flex-col items-start ${className}`}>
        <div className="flex items-center gap-4">
          <CrestMark size={54} />
          <div className="flex flex-col">
            <span dir="ltr" className={`font-serif text-3xl sm:text-4xl font-medium leading-none tracking-[0.03em] ${textColor}`}>
              <span className="italic font-normal me-1 text-gold">Le</span>
              Zénith Hôtel
            </span>
            <span
              dir="ltr"
              className={`mt-2 text-[11px] font-sans font-medium tracking-[0.3em] uppercase ${goldAccent}`}
            >
              &amp; Spa · Casablanca
            </span>
          </div>
        </div>
        {/* Heritage tapered divider with 4 gold stars */}
        <div className="mt-4 flex items-center gap-2.5 w-full max-w-[270px]" aria-hidden="true">
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-gold" />
          <span className="flex items-center gap-1.5 text-gold text-[11px] leading-none">
            <span>★</span>
            <span>★</span>
            <span>★</span>
            <span>★</span>
          </span>
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-gold" />
        </div>
      </div>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <CrestMark size={34} />
      <span
        dir="ltr"
        className={`font-serif text-[23px] font-medium leading-none tracking-[0.04em] ${textColor}`}
      >
        <span className="italic font-normal me-1 text-gold">Le</span>
        Zénith
      </span>
    </span>
  );
}
