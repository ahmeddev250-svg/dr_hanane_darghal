import { Award, CalendarPlus, CheckCircle2, GraduationCap, Instagram } from 'lucide-react';
import { DOCTOR_KEYWORDS, IMAGES, Language, PRACTICE } from '../data/practice';
import { ScrollReveal } from './ScrollReveal';

interface DoctorProfileSectionProps {
  lang: Language;
  onOpenBooking: () => void;
}

export function DoctorProfileSection({ lang, onOpenBooking }: DoctorProfileSectionProps) {
  const isArabic = lang === 'ar';

  const credentials = isArabic
    ? [
        'دكتوراه في الطب من كلية الطب بالرباط',
        'تكوين بالمركز الاستشفائي الجامعي ابن سينا بالرباط',
        'طب وجراحة الأمراض الجلدية للبالغين والأطفال',
        'شهادات متخصصة في الليزر الطبي والطب التجميلي',
      ]
    : [
        'Doctorat de la Faculté de Médecine de Rabat',
        'Centre Hospitalier Universitaire Ibn Sina de Rabat',
        'Dermatologie médico-chirurgicale & pédiatrique',
        'Certifications en lasers médicaux & médecine esthétique',
      ];

  return (
    <section id="team" className="section-y bg-secondary/70 overflow-x-clip">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Portrait Column */}
          <ScrollReveal className="lg:col-span-5">
            <div className="relative rounded-[28px] bg-white p-3 shadow-card border border-border/80">
              <div className="rounded-[22px] overflow-hidden aspect-square bg-primary-soft">
                <img
                  src={IMAGES.doctorJdp}
                  alt={
                    isArabic
                      ? 'الدكتورة حنان درغال خلال مؤتمر طب الجلد'
                      : 'Dr. Hanane Darghal lors des Journées Dermatologiques'
                  }
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-2 py-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-success shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-foreground">
                    {isArabic ? 'استشارات يومية بالرباط' : 'Consultations sur RDV · Rabat'}
                  </span>
                </div>
                <a
                  href={PRACTICE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                >
                  <Instagram className="w-4 h-4" />
                  <span dir="ltr">{PRACTICE.instagramHandle}</span>
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Profile Narrative Column */}
          <ScrollReveal delayMs={100} className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-soft text-primary text-xs font-bold uppercase tracking-wider">
              <GraduationCap className="w-4 h-4" />
              <span>{isArabic ? 'طبيبتكم المختصة' : 'Votre Spécialiste'}</span>
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-tight text-foreground">
              {PRACTICE.doctorName[lang]}
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
              {isArabic
                ? 'تضع الدكتورة حنان درغال خبرتها الطبية في خدمة مرضاها لتشخيص وعلاج مختلف الأمراض الجلدية، ومشاكل الشعر والأظافر. بفضل مقاربة إنسانية دقيقة ومخصصة، تحرص على مرافقة كل مريض بشرح واضح وعلاج ملائم.'
                : 'Dr. Hanane Darghal est une dermatologue spécialisée dans le diagnostic et le traitement des maladies de la peau, des cheveux et des ongles. Grâce à une approche attentive et personnalisée, elle veille à offrir des soins adaptés à chaque patient, en alliant compétence médicale et écoute.'}
            </p>

            {/* Credentials List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {credentials.map((cred) => (
                <div
                  key={cred}
                  className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-white border border-border/70 shadow-soft"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-foreground leading-snug">
                    {cred}
                  </span>
                </div>
              ))}
            </div>

            {/* Localized Clinical Keyword Pill Tags */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <Award className="w-4 h-4 text-warm" />
                <span>{isArabic ? 'مجالات التخصص' : 'Domaines d’intervention'}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {DOCTOR_KEYWORDS[lang].map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1.5 rounded-full bg-white border border-border text-xs sm:text-sm font-medium text-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-primary text-white text-sm font-semibold shadow-glow hover:opacity-95 transition-opacity"
              >
                <CalendarPlus className="w-4 h-4" />
                <span>
                  {isArabic
                    ? 'احجز استشارة مع الدكتورة'
                    : 'Consulter Dr. Hanane Darghal'}
                </span>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
