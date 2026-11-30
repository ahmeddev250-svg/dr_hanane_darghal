import { Building2, ShieldCheck, Sparkles, Stethoscope } from 'lucide-react';
import { IMAGES, Language, STATS } from '../data/practice';
import { NumberCounter } from './NumberCounter';
import { ScrollReveal } from './ScrollReveal';

interface AboutSectionProps {
  lang: Language;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const isArabic = lang === 'ar';

  const pillars = isArabic
    ? [
        {
          icon: ShieldCheck,
          title: 'التعقيم والسلامة الطبية',
          desc: 'بروتوكولات تعقيم صارمة ومعدات أحادية الاستعمال لضمان أقصى درجات الأمان الصحي.',
        },
        {
          icon: Stethoscope,
          title: 'أجهزة ليزر معتمدة عالمياً',
          desc: 'تجهيزات Duetto MT EVO و Jeisys Edge ONE و Hydra Beauty لعلاجات دقيقة ومريحة.',
        },
        {
          icon: Sparkles,
          title: 'فضاء هادئ ومرحب',
          desc: 'قاعة استقبال وانتظار مريحة في قلب حي حسان بالرباط لراحة تامة طوال زيارتكم.',
        },
      ]
    : [
        {
          icon: ShieldCheck,
          title: 'Hygiène & Stérilisation Rigoureuse',
          desc: 'Protocoles médicaux stricts, instrumentation stérilisée et consommables à usage unique.',
        },
        {
          icon: Stethoscope,
          title: 'Technologies Laser Certifiées',
          desc: 'Plateformes Quanta Duetto MT EVO, Jeisys Edge ONE et Hydra Beauty de dernière génération.',
        },
        {
          icon: Sparkles,
          title: 'Accueil Chaleureux & Serein',
          desc: 'Un espace calme, moderne et lumineux au cœur de Hassan à Rabat pour votre confort.',
        },
      ];

  return (
    <section id="about" className="section-y bg-secondary/70 overflow-x-clip">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Mission, Animated Counters & Pillars */}
          <ScrollReveal className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-soft text-primary text-xs font-bold uppercase tracking-wider">
              <Building2 className="w-4 h-4" />
              <span>{isArabic ? 'العيادة' : 'Le Cabinet'}</span>
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-tight text-foreground">
              {isArabic
                ? 'بيئة طبية عصرية تجمع بين الأمان الطبي والراحة'
                : 'Un cabinet moderne pensé pour votre santé cutanée et votre sérénité'}
            </h2>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              {isArabic
                ? 'في قلب حي حسان بالرباط، يستقبلكم مكتب الدكتورة حنان درغال في فضاء حديث مجهز بأحدث التقنيات التشخيصية والعلاجية لتقديم رعاية شخصية لكل مريض.'
                : 'Situé Place Chili à Hassan, le cabinet vous accueille dans un cadre apaisant doté d’équipements dermatologiques et laser de référence pour des soins précis et rassurants.'}
            </p>

            {/* Hydrated Metrics Grid */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-2">
              {STATS.map((stat) => (
                <div
                  key={stat.id}
                  className="rounded-2xl bg-white border border-border/80 p-4 shadow-soft text-center"
                >
                  <div className="font-display font-extrabold text-2xl sm:text-3xl text-primary">
                    <NumberCounter
                      value={stat.value}
                      decimals={stat.decimals}
                      suffix={stat.suffix}
                    />
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground mt-1">
                    {stat.label[lang]}
                  </p>
                </div>
              ))}
            </div>

            {/* Pillars */}
            <div className="space-y-3 pt-2">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-border/70 shadow-soft"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary-soft flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-base text-foreground">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Right Column: Clinic Interior Gallery */}
          <ScrollReveal delayMs={100} className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-[24px] overflow-hidden bg-white p-2 shadow-card border border-border/70">
                <div className="rounded-[18px] overflow-hidden aspect-[3/4]">
                  <img
                    src={IMAGES.clinicReception}
                    alt={
                      isArabic
                        ? 'استقبال عيادة الدكتورة حنان درغال بالرباط'
                        : 'Accueil et réception du Cabinet Dr. Hanane Darghal'
                    }
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
              <div className="rounded-[24px] overflow-hidden bg-white p-2 shadow-card border border-border/70 mt-6 sm:mt-10">
                <div className="rounded-[18px] overflow-hidden aspect-[3/4]">
                  <img
                    src={IMAGES.clinicWaiting}
                    alt={
                      isArabic
                        ? 'قاعة الانتظار الهادئة في العيادة'
                        : 'Salle d’attente moderne et chaleureuse du cabinet'
                    }
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
