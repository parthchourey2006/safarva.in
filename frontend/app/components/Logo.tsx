import Link from 'next/link';

interface LogoProps {
  href?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'light' | 'dark';
  showTagline?: boolean;
}

const sizeMap = {
  sm: 'text-2xl',
  md: 'text-3xl',
  lg: 'text-4xl',
  xl: 'text-5xl',
};

/**
 * Safarva text logo - italic serif (Playfair Display) with a teal → blue gradient
 * inspired by the reference brand asset.
 */
export default function Logo({
  href = '/',
  size = 'md',
  variant = 'light',
  showTagline = false,
}: LogoProps) {
  const sizeClass = sizeMap[size];
  // On dark backgrounds we brighten the gradient stops.
  const gradient =
    variant === 'dark'
      ? 'from-teal-300 via-cyan-400 to-blue-400'
      : 'from-teal-600 via-cyan-700 to-blue-700';

  const inner = (
    <span
      data-testid="safarva-logo"
      className="inline-flex items-baseline gap-1 select-none"
    >
      <span
        className={`font-playfair italic font-extrabold tracking-tight bg-gradient-to-r ${gradient} bg-clip-text text-transparent ${sizeClass}`}
        style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
      >
        Safarva
      </span>
      {showTagline && (
        <span className="hidden sm:inline text-xs uppercase tracking-[0.25em] text-gray-400 ml-2">
          Travel
        </span>
      )}
    </span>
  );

  if (!href) return inner;
  return (
    <Link href={href} className="inline-flex items-center group">
      {inner}
    </Link>
  );
}

// Backwards-compat export removed (was a URL constant for image logo).
