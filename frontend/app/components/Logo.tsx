import Link from 'next/link';

interface LogoProps {
  href?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
}

const sizeMap = {
  sm: { h: 'h-8', w: 'w-auto' },
  md: { h: 'h-10', w: 'w-auto' },
  lg: { h: 'h-14', w: 'w-auto' },
};

export const LOGO_URL =
  'https://customer-assets.emergentagent.com/job_sacred-journeys-in/artifacts/lm8fgdot_Gemini_Generated_Image_xwe45hxwe45hxwe4.png';

export default function Logo({ href = '/', size = 'md', variant = 'light' }: LogoProps) {
  const s = sizeMap[size];
  const bg = variant === 'dark' ? 'bg-white/95 backdrop-blur-sm' : 'bg-transparent';
  const content = (
    <span
      className={`inline-flex items-center rounded-md px-2 py-1 ${bg}`}
      data-testid="safarva-logo"
    >
      <img
        src={LOGO_URL}
        alt="Safarva"
        className={`${s.h} ${s.w} object-contain`}
        draggable={false}
      />
    </span>
  );
  if (!href) return content;
  return (
    <Link href={href} className="inline-block">
      {content}
    </Link>
  );
}
