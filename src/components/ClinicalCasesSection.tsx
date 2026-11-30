import { ArrowLeft, ArrowRight, Microscope } from 'lucide-react';
import { CLINICAL_CASES, Language } from '../data/practice';
import { ScrollReveal } from './ScrollReveal';

interface ClinicalCasesSectionProps {
  lang: Language;
  onOpenBooking: () => void;
}

export function ClinicalCasesSection({ lang, onOpenBooking }: ClinicalCasesSectionProps) {
  const isArabic = lang === 'ar';
  const ArrowIcon = isArabic ? ArrowLeft : ArrowRight;

  return (
    <section id="cases" className="section-y bg-background overflow-x-clip">
      <div className="container-site">
        <ScrollReveal className="max-w-3xl mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-soft text-primary text-xs font-bold uppercase tracking-wider">
            <Microscope className="w-4 h-4" />
            <span>
              {isArabic ? 'حالات وبروتوكولات سريرية' : 'Protocoles & Cas Cliniques'}
            </span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight text-foreground">
            {isArabic
              ? 'بروتوكولات علاجية مخصصة ونتائج موثقة'
              : 'Des protocoles ciblés pour des résultats durables'}
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {isArabic
              ? 'يخضع كل مريض لتقييم طبي دقيق يحدد نوع البشرة والبروتوكول الأنسب لتحقيق تحسن تدريجي وآمن.'
              : 'Chaque prise en charge débute par un diagnostic dermatologique complet afin d’adapter les paramètres laser et les soins aux besoins précis de votre peau.'}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CLINICAL_CASES.map((item, idx) => (
            <ScrollReveal key={item.id} delayMs={idx * 75}>
              <article className="h-full rounded-[24px] bg-white border border-border/80 shadow-soft hover:shadow-card transition-shadow duration-300 overflow-hidden flex flex-col sm:flex-row">
                <div className="sm:w-2/5 h-60 sm:h-auto bg-secondary shrink-0 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.imageAlt[lang]}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <span className="inline-block px-3 py-1 rounded-full bg-primary-soft text-primary text-xs font-bold">
                      {item.category[lang]}
                    </span>
                    <h3 className="font-display font-semibold text-lg sm:text-xl text-foreground leading-snug">
                      {item.title[lang]}
                    </h3>
                    <p className="text-xs font-semibold text-primary-deep">
                      {item.protocol[lang]}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.outcome[lang]}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-deep transition-colors self-start"
                  >
                    <span>{isArabic ? 'استشارة حول هذه الحالة' : 'Demander un bilan'}</span>
                    <ArrowIcon className="w-4 h-4" />
                  </button>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
