import { Link } from 'react-router-dom';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  variant?: 'default' | 'light';
  to?: string;
}

const sizeMap = {
  sm: { icon: 28, text: 'text-lg' },
  md: { icon: 36, text: 'text-xl' },
  lg: { icon: 48, text: 'text-2xl' },
  xl: { icon: 64, text: 'text-3xl' },
};

export default function Logo({ size = 'md', showText = true, variant = 'default', to = '/' }: LogoProps) {
  const s = sizeMap[size];

  return (
    <Link to={to} className="flex items-center gap-2.5 group" aria-label="JeevanDrop home">
      <JeevanDropIcon size={s.icon} />
      {showText && (
        <span className={`font-display font-extrabold tracking-tight ${s.text} ${variant === 'light' ? 'text-white' : 'text-ink-900'}`}>
          Jeevan<span className="text-primary-600">Drop</span>
        </span>
      )}
    </Link>
  );
}

export function JeevanDropIcon({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0 transition-transform group-hover:scale-105">
      <defs>
        <linearGradient id="jd-drop-grad" x1="32" y1="4" x2="32" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ef4444" />
          <stop offset="1" stopColor="#991b1b" />
        </linearGradient>
      </defs>
      <path d="M32 4 C32 4, 56 36, 56 46 A24 24 0 1 1 8 46 C8 36, 32 4, 32 4 Z" fill="url(#jd-drop-grad)" />
      <path d="M32 18 C32 18, 47 38, 47 46 A15 15 0 1 1 17 46 C17 38, 32 18, 32 18 Z" fill="white" opacity="0.15" />
      <path d="M24 36 C24 36, 28 32, 32 32 C36 32, 40 36, 40 36 C40 36, 36 40, 32 40 C28 40, 24 36, 24 36 Z" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
      <path d="M22 43 C22 43, 26 47, 32 47 C38 47, 42 43, 42 43" stroke="white" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.7" />
    </svg>
  );
}
