import { Sparkles } from 'lucide-react';
import { Language, MARQUEE_ITEMS } from '../data/practice';

interface MarqueeRibbonsProps {
  lang: Language;
}

export function MarqueeRibbons({ lang }: MarqueeRibbonsProps) {
  const items = MARQUEE_ITEMS[lang];
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <section
      aria-label={lang === 'fr' ? 'Points forts cliniques' : 'أبرز التخصصات'}
      className="relative py-14 overflow-x-clip bg-background select-none pointer-events-none"
    >
      <div dir="ltr" className="relative">
        {/* Back Ribbon */}
        <div className="bg-primary-soft text-primary rotate-[2.4deg] py-6 border-y border-primary/15 overflow-hidden">
          <div className="flex w-max animate-marquee-rev">
            {repeated.map((item, idx) => (
              <div
                key={`back-${idx}`}
                className="flex items-center gap-4 px-6 text-lg sm:text-xl font-bold whitespace-nowrap"
              >
                <Sparkles className="w-5 h-5 text-warm shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Front Ribbon */}
        <div className="bg-primary-deep text-white -rotate-[2.4deg] py-6 -mt-14 shadow-elevated overflow-hidden">
          <div className="flex w-max animate-marquee-fwd">
            {repeated.map((item, idx) => (
              <div
                key={`front-${idx}`}
                className="flex items-center gap-4 px-6 text-lg sm:text-xl font-bold whitespace-nowrap"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-warm shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
