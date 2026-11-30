import { ArrowLeft, ArrowRight, CalendarPlus, MapPin, Phone } from 'lucide-react';
import { IMAGES, Language, PRACTICE } from '../data/practice';
import { ScrollReveal } from './ScrollReveal';

interface ConsultationBannerProps {
  lang: Language;
  onOpenBooking: () => void;
}

export function ConsultationBanner({ lang, onOpenBooking }: ConsultationBannerProps) {
  const isArabic = lang === 'ar';
  const ArrowIcon = isArabic ? ArrowLeft : ArrowRight;

  return (
    <section id="contact" className="section-y bg-background overflow-x-clip">
      <div className="container-site">
        <ScrollReveal>
          <div className="relative rounded-[28px] overflow-hidden shadow-elevated min-h-[470px]">
            {/* Background Clinic Photo + Gradient Overlay */}
            <img
              src={IMAGES.clinicOffice}
              alt={
                isArabic
                  ? 'مكتب الاستشارة الطبية للدكتورة حنان درغال'
                  : 'Bureau de consultation du Cabinet Dr. Hanane Darghal'
              }
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-banner" />

            {/* Content Grid */}
            <div className="relative z-10 p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column */}
              <div className="lg:col-span-7 text-white space-y-5">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-white border border-white/20 text-xs sm:text-sm font-medium">
                  <MapPin className="w-4 h-4 text-warm shrink-0" />
                  <span>{PRACTICE.shortLocation[lang]} · Résidence Le Piétri</span>
                </div>

                <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-tight">
                  {isArabic
                    ? 'استشارة مباشرة مع الدكتورة حنان درغال'
                    : 'Consultation Directe avec Dr. Hanane Darghal'}
                </h2>

                <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-xl">
                  {PRACTICE.address[lang]}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-warm text-foreground font-bold text-sm sm:text-base shadow-elevated hover:opacity-95 transition-opacity"
                  >
                    <CalendarPlus className="w-4 h-4" />
                    <span>{isArabic ? 'حجز موعد الآن' : 'Prendre RDV'}</span>
                    <ArrowIcon className="w-4 h-4" />
                  </button>

                  <a
                    href={PRACTICE.phoneHref}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/15 backdrop-blur-md text-white border border-white/25 hover:bg-white/25 text-sm sm:text-base font-semibold transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span dir="ltr">{PRACTICE.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              {/* Right Floating Action Card: STRICT PURE MAP SURFACE */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="w-full max-w-[460px] bg-white text-foreground rounded-[24px] p-3.5 sm:p-4 shadow-elevated">
                  <div className="w-full h-[330px] sm:h-[370px] rounded-[18px] overflow-hidden border border-border bg-secondary">
                    <iframe
                      title={
                        isArabic
                          ? 'خريطة موقع عيادة الدكتورة حنان درغال بالرباط'
                          : 'Carte de localisation du Cabinet Dr. Hanane Darghal à Rabat'
                      }
                      src={PRACTICE.mapEmbedUrl}
                      className="w-full h-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
