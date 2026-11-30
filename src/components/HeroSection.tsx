import { ArrowRight, ArrowLeft, CalendarPlus, MapPin, Star, Stethoscope } from 'lucide-react';
import { IMAGES, Language, PRACTICE } from '../data/practice';
import { CircularTrustBadge } from './CircularTrustBadge';

interface HeroSectionProps {
  lang: Language;
  onOpenBooking: () => void;
}

export function HeroSection({ lang, onOpenBooking }: HeroSectionProps) {
  const isArabic = lang === 'ar';
  const ArrowIcon = isArabic ? ArrowLeft : ArrowRight;

  return (
    <section
      id="home"
      className="relative bg-medical-plus pt-28 sm:pt-32 lg:pt-36 pb-14 lg:pb-20 overflow-x-clip"
    >
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Clinical Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            {/* Top Status Badge */}
            <div className="inline-flex flex-wrap items-center gap-2 px-4 py-2 rounded-full bg-white border border-border shadow-soft text-xs sm:text-sm font-medium text-foreground">
              <span className="w-2.5 h-2.5 rounded-full bg-success shrink-0" />
              <span>
                {isArabic
                  ? 'مفتوح اليوم · يغلق على 18:30 · حسان، الرباط'
                  : 'Ouvert aujourd’hui · Ferme à 18:30 · Hassan, Rabat'}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-extrabold text-[38px] sm:text-[52px] lg:text-[62px] leading-[1.08] tracking-[-0.025em] text-foreground whitespace-pre-line">
              {isArabic
                ? 'مرحباً بكم في عيادة\nالدكتورة حنان درغال'
                : 'Bienvenue au Cabinet\nDr. Hanane Darghal'}
            </h1>

            {/* Supporting Narrative */}
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground max-w-2xl">
              {isArabic
                ? 'اختصاصية في طب وجراحة الأمراض الجلدية، طب جلد الأطفال، الليزر الطبي والطب التجميلي بالرباط. نرافقكم بعناية دقيقة وإصغاء شخصي لعلاج أمراض الجلد والشعر والأظافر بأحدث التقنيات الطبية.'
                : 'Dermatologue spécialisée en dermatologie médico-chirurgicale, pédiatrique, lasers médicaux et médecine esthétique à Rabat. Grâce à une écoute attentive et des équipements de pointe, nous prenons en charge les affections de la peau, des cheveux et des ongles.'}
            </p>

            {/* Action CTA Cluster */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-gradient-primary text-white text-sm sm:text-base font-semibold shadow-glow hover:opacity-95 transition-opacity"
              >
                <CalendarPlus className="w-5 h-5" />
                <span>{isArabic ? 'حجز موعد عبر الإنترنت' : 'Prendre Rendez-vous'}</span>
              </button>

              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white border border-border text-foreground hover:bg-primary-soft hover:text-primary text-sm sm:text-base font-semibold shadow-soft transition-colors"
              >
                <span>{isArabic ? 'اكتشف علاجاتنا' : 'Découvrir nos soins'}</span>
                <ArrowIcon className="w-4 h-4" />
              </a>
            </div>

            {/* Social Proof Bar */}
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <div className="flex -space-x-2 rtl:space-x-reverse">
                {['OK', 'SH', 'GH'].map((initials) => (
                  <div
                    key={initials}
                    className="w-10 h-10 rounded-full bg-primary-soft border-2 border-white flex items-center justify-center text-xs font-bold text-primary shadow-soft"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center gap-0.5 text-warm">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="w-4 h-4 fill-warm text-warm" />
                    ))}
                  </div>
                  <span className="font-bold text-sm text-foreground">
                    {PRACTICE.rating}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    ({PRACTICE.reviewCount}{' '}
                    {isArabic ? 'رأي على جوجل' : 'avis Google'})
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>{PRACTICE.shortLocation[lang]} · Place Chili</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Doctor Portrait Card + Circular Trust Badge */}
          <div className="lg:col-span-5 relative px-2 sm:px-4">
            <div className="relative rounded-[28px] bg-white p-2.5 sm:p-3 shadow-elevated border border-border/80">
              <CircularTrustBadge
                lang={lang}
                className="absolute -top-5 -end-2 sm:-end-5 z-30"
              />

              <div className="relative rounded-[22px] overflow-hidden bg-secondary aspect-[4/5]">
                <img
                  src={IMAGES.heroDoctor}
                  alt={
                    isArabic
                      ? 'الدكتورة حنان درغال في عيادتها بالرباط'
                      : 'Dr. Hanane Darghal dans son cabinet de dermatologie à Rabat'
                  }
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating Metric Card - Bottom Start (kept inside viewport) */}
              <div className="mt-3 sm:mt-0 sm:absolute sm:bottom-6 sm:start-6 z-20 rounded-2xl bg-white px-4 py-3 shadow-card border border-border/70 flex items-center gap-3 animate-float">
                <div className="w-10 h-10 rounded-xl bg-warm-soft flex items-center justify-center shrink-0">
                  <Star className="w-5 h-5 fill-warm text-warm" />
                </div>
                <div>
                  <p className="font-display font-bold text-sm text-foreground">
                    5.0 / 5 · 63 {isArabic ? 'تقييم' : 'Avis'}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {isArabic ? 'ثقة وإصغاء مستمر' : 'Écoute, confiance & douceur'}
                  </p>
                </div>
              </div>

              {/* Floating Metric Card - Bottom End (desktop+) */}
              <div className="hidden sm:flex absolute bottom-6 end-6 z-20 rounded-2xl bg-primary-deep text-white px-4 py-3 shadow-elevated items-center gap-2.5">
                <Stethoscope className="w-5 h-5 text-warm shrink-0" />
                <div className="text-xs font-semibold leading-tight">
                  <span>{isArabic ? 'تكنولوجيا الليزر الطبي' : 'Lasers Duetto & CO2'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
