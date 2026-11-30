import { ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react';
import { Language, SERVICES } from '../data/practice';
import { ScrollReveal } from './ScrollReveal';

interface ServicesSectionProps {
  lang: Language;
  onSelectService: (serviceId: string) => void;
}

export function ServicesSection({ lang, onSelectService }: ServicesSectionProps) {
  const isArabic = lang === 'ar';
  const ArrowIcon = isArabic ? ArrowLeft : ArrowRight;

  return (
    <section id="services" className="section-y bg-background overflow-x-clip">
      <div className="container-site">
        <ScrollReveal className="max-w-3xl mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-soft text-primary text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>
              {isArabic ? 'العلاجات والتخصصات' : 'Expertise & Soins Médicaux'}
            </span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight text-foreground">
            {isArabic
              ? 'رعاية جلدية شاملة وتقنيات ليزر متطورة'
              : 'Des soins dermatologiques complets et plateformes laser médicales'}
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {isArabic
              ? 'يجمع مكتب الدكتورة حنان درغال بين التشخيص السريري الدقيق وأحدث أجهزة الليزر المعتمدة عالمياً لضمان نتائج آمنة ومستدامة.'
              : 'Le cabinet réunit dermatologie clinique, pédiatrique, plateformes laser de dernière génération et médecine esthétique pour une prise en charge globale et sécurisée.'}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service, index) => (
            <ScrollReveal key={service.id} delayMs={index * 70}>
              <article className="group h-full rounded-[24px] bg-white border border-border/80 shadow-soft hover:shadow-card transition-shadow duration-300 flex flex-col overflow-hidden">
                <div className="relative h-80 sm:h-96 bg-secondary overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.imageAlt[lang]}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-4 start-4 px-3.5 py-1.5 rounded-full bg-white/95 text-primary text-xs font-bold shadow-soft">
                    {service.category[lang]}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <h3 className="font-display font-semibold text-xl text-foreground leading-snug">
                      {service.title[lang]}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {service.description[lang]}
                    </p>
                    <ul className="space-y-2 pt-1">
                      {service.benefits[lang].map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2 text-xs sm:text-sm text-foreground/90"
                        >
                          <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-border/60">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.id)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-deep transition-colors"
                    >
                      <span>
                        {isArabic ? 'طلب موعد لهذا العلاج' : 'Prendre RDV pour ce soin'}
                      </span>
                      <ArrowIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
