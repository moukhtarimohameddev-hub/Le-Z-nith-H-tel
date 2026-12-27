interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: 'start' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = 'start',
  theme = 'light',
  className = '',
}: SectionHeadingProps) {
  const isCentered = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div
      className={`${isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'} ${className}`}
    >
      {kicker && (
        <p className={`kicker mb-3 ${isDark ? 'text-gold-soft' : 'text-gold-dark'}`}>
          {kicker}
        </p>
      )}
      <h2 className={`heading-section ${isDark ? 'text-white' : 'text-navy'}`}>
        {title}
      </h2>
      <div
        className={`editorial-divider mt-5 mb-6 ${isCentered ? 'mx-auto' : ''}`}
        aria-hidden="true"
      />
      {description && (
        <p className={`lead-text ${isDark ? 'text-white/75' : 'text-muted'}`}>
          {description}
        </p>
      )}
    </div>
  );
}
