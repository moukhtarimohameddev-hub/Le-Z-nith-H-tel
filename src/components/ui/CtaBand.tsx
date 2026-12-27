import { Link } from 'react-router-dom';

interface CtaBandProps {
  title: string;
  description: string;
  primaryLabel: string;
  primaryTo: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  tone?: 'navy' | 'ivory';
}

export function CtaBand({
  title,
  description,
  primaryLabel,
  primaryTo,
  secondaryLabel,
  secondaryTo,
  tone = 'navy',
}: CtaBandProps) {
  const isNavy = tone === 'navy';

  return (
    <section
      className={`section-space-compact ${
        isNavy ? 'bg-navy text-white' : 'bg-ivory border-t border-hairline text-navy'
      }`}
    >
      <div className="container-editorial text-center">
        <h2 className={`heading-section mb-4 ${isNavy ? 'text-white' : 'text-navy'}`}>
          {title}
        </h2>
        <div className="editorial-divider mx-auto mb-6" aria-hidden="true" />
        <p className={`lead-text mb-9 ${isNavy ? 'text-white/75' : 'text-muted'}`}>
          {description}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to={primaryTo} className={isNavy ? 'btn-gold' : 'btn-primary'}>
            {primaryLabel}
          </Link>
          {secondaryLabel && secondaryTo && (
            <Link
              to={secondaryTo}
              className={isNavy ? 'btn-outline-light' : 'btn-outline-navy'}
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
