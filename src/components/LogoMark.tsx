import { LOGO_CONFIG } from '../data/practice';

interface LogoMarkProps {
  size?: 'nav' | 'footer';
}

export function LogoMark({ size = 'nav' }: LogoMarkProps) {
  const sizeClass =
    size === 'nav'
      ? 'w-16 h-16 sm:w-20 sm:h-20 p-1'
      : 'w-16 h-16 p-1';

  return (
    <div
      className={`${sizeClass} rounded-full bg-white border border-border/80 shadow-soft flex items-center justify-center overflow-hidden shrink-0`}
    >
      {LOGO_CONFIG.src ? (
        <img
          src={LOGO_CONFIG.src}
          alt={LOGO_CONFIG.alt}
          className="w-full h-full object-contain scale-110 rounded-full"
        />
      ) : (
        <span className="font-bold text-primary text-sm">{LOGO_CONFIG.monogram}</span>
      )}
    </div>
  );
}
