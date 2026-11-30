import { ArrowUp, Clock, Instagram, Mail, MapPin, Phone, Star } from 'lucide-react';
import { Language, PRACTICE, SERVICES } from '../data/practice';
import { LogoMark } from './LogoMark';

interface FooterProps {
  lang: Language;
  onOpenBooking: (serviceId?: string) => void;
}

export function Footer({ lang, onOpenBooking }: FooterProps) {
  const isArabic = lang === 'ar';
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="footer-contact"
      className="bg-primary-deep text-white pt-14 pb-8 overflow-x-clip"
    >
      <div className="container-site space-y-12">
        {/* Top Bar */}
        <div className="rounded-3xl bg-white/10 border border-white/15 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-white">
              {PRACTICE.clinicName[lang]}
            </h2>
            <p className="text-xs sm:text-sm text-white/80">
              {PRACTICE.address[lang]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 text-xs font-bold">
              <Star className="w-4 h-4 fill-warm text-warm" />
              <span>
                {PRACTICE.rating} ({PRACTICE.reviewCount} {isArabic ? 'رأي' : 'avis'})
              </span>
            </div>

            <a
              href={PRACTICE.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-primary-deep text-xs sm:text-sm font-bold hover:bg-warm-soft transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span dir="ltr">{PRACTICE.phoneDisplay}</span>
            </a>

            <a
              href={`mailto:${PRACTICE.email}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/25 text-white text-xs sm:text-sm font-semibold hover:bg-white/25 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span dir="ltr">{PRACTICE.email}</span>
            </a>
          </div>
        </div>

        {/* Main 4-Column Footer Body */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Col 1: Logo + Mission + Social */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <LogoMark size="footer" />
              <div>
                <p className="font-display font-bold text-base text-white">
                  {PRACTICE.doctorName[lang]}
                </p>
                <p className="text-xs text-white/75">{PRACTICE.specialtyShort[lang]}</p>
              </div>
            </div>
            <p className="text-sm text-white/80 leading-relaxed">
              {isArabic
                ? 'رعاية جلدية متكاملة بالرباط تجمع بين الخبرة الطبية والتكنولوجيا الحديثة وإصغاء إنساني مستمر.'
                : 'Prise en charge dermatologique complète à Rabat alliant compétence médicale, lasers de pointe et écoute attentive.'}
            </p>
            <a
              href={PRACTICE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-warm hover:underline"
            >
              <Instagram className="w-4 h-4" />
              <span dir="ltr">{PRACTICE.instagramHandle}</span>
            </a>
          </div>

          {/* Col 2: Main Navigation */}
          <div className="space-y-3">
            <h3 className="font-display font-semibold text-base text-white">
              {isArabic ? 'روابط سريعة' : 'Navigation'}
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <a href="#home" className="hover:text-warm transition-colors">
                  {isArabic ? 'الرئيسية' : 'Accueil'}
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-warm transition-colors">
                  {isArabic ? 'الدكتورة حنان درغال' : 'Votre Spécialiste'}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-warm transition-colors">
                  {isArabic ? 'العلاجات والليزر' : 'Soins & Lasers'}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-warm transition-colors">
                  {isArabic ? 'العيادة' : 'Le Cabinet'}
                </a>
              </li>
              <li>
                <a href="#cases" className="hover:text-warm transition-colors">
                  {isArabic ? 'الحالات السريرية' : 'Cas Cliniques'}
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-warm transition-colors">
                  {isArabic ? 'آراء المرضى' : 'Avis Patients'}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Key Services */}
          <div className="space-y-3">
            <h3 className="font-display font-semibold text-base text-white">
              {isArabic ? 'التخصصات الطبية' : 'Soins & Plateformes'}
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(svc.id)}
                    className="text-start hover:text-warm transition-colors"
                  >
                    {svc.title[lang]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Hours */}
          <div className="space-y-3">
            <h3 className="font-display font-semibold text-base text-white">
              {isArabic ? 'معلومات الاتصال وساعات العمل' : 'Coordonnées & Horaires'}
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-warm shrink-0 mt-1" />
                <a
                  href={PRACTICE.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-warm transition-colors"
                >
                  {PRACTICE.address[lang]} ({PRACTICE.plusCode})
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-warm shrink-0" />
                <div className="flex flex-wrap gap-x-3 gap-y-1" dir="ltr">
                  <a href={PRACTICE.phoneHref} className="hover:text-warm">
                    {PRACTICE.phoneDisplay}
                  </a>
                  <span>·</span>
                  <a href={PRACTICE.mobileHref} className="hover:text-warm">
                    {PRACTICE.mobileDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-warm shrink-0 mt-1" />
                <div>
                  <p>
                    {isArabic
                      ? 'الإثنين - الجمعة: 09:00 - 18:30'
                      : 'Lun – Ven : 09:00 – 18:30'}
                  </p>
                  <p>
                    {isArabic
                      ? 'السبت: 09:00 - 14:00 · الأحد: مغلق'
                      : 'Sam : 09:00 – 14:00 · Dim : Fermé'}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/75">
          <p>
            © {currentYear} {PRACTICE.clinicName[lang]}.{' '}
            {isArabic ? 'جميع الحقوق محفوظة.' : 'Tous droits réservés.'}
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors"
          >
            <span>{isArabic ? 'العودة للأعلى' : 'Haut de page'}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
