import { ShieldCheck } from 'lucide-react';
import { Language, PRACTICE } from '../data/practice';

interface CircularTrustBadgeProps {
  lang: Language;
  className?: string;
}

export function CircularTrustBadge({ lang, className = '' }: CircularTrustBadgeProps) {
  const isArabic = lang === 'ar';
  const hasPositionClass = /\b(absolute|fixed)\b/.test(className);
  const positionFallback = hasPositionClass ? '' : 'relative';
  const pathId = `doctor-stamp-path-${lang}`;
  const ringText = isArabic ? PRACTICE.stampTextRtl : PRACTICE.stampTextLtr;

  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className={`${positionFallback} ${className} w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white shadow-elevated border border-border/60 flex items-center justify-center select-none`}
    >
      <div key={lang} className="w-full h-full animate-spin-slow origin-center">
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <defs>
            <path
              id={pathId}
              d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
            />
          </defs>
          <text
            style={{ direction: isArabic ? 'rtl' : 'ltr' }}
            className={
              isArabic
                ? 'text-[11px] font-bold fill-primary-deep'
                : 'text-[9px] font-bold tracking-[0.14em] uppercase fill-primary-deep'
            }
          >
            <textPath href={`#${pathId}`} startOffset="0%">
              {ringText}
            </textPath>
          </text>
        </svg>
      </div>

      <div className="absolute w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow">
        <ShieldCheck className="w-7 h-7 sm:w-8 sm:h-8 text-white" strokeWidth={2.1} />
      </div>
    </div>
  );
}
