import { useEffect, useRef, useState } from 'react';
import { CalendarPlus, ChevronDown, Globe, Menu, Phone, X } from 'lucide-react';
import { Language, PRACTICE, SERVICES } from '../data/practice';
import { LogoMark } from './LogoMark';

interface HeaderProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onOpenBooking: (serviceId?: string) => void;
}

const SECTION_IDS = ['home', 'team', 'services', 'about', 'cases', 'testimonials', 'contact'];

export function Header({ lang, onToggleLang, onOpenBooking }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const updateScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 40);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems = [
    { id: 'home', label: { fr: 'Accueil', ar: 'الرئيسية' } },
    { id: 'team', label: { fr: 'Spécialiste', ar: 'الدكتورة' } },
    { id: 'services', label: { fr: 'Soins & Lasers', ar: 'العلاجات والليزر' }, hasDropdown: true },
    { id: 'about', label: { fr: 'Le Cabinet', ar: 'العيادة' } },
    { id: 'cases', label: { fr: 'Cas Cliniques', ar: 'حالات سريرية' } },
    { id: 'testimonials', label: { fr: 'Avis', ar: 'آراء المرضى' } },
  ];

  const nextLang: Language = lang === 'fr' ? 'ar' : 'fr';

  return (
    <header className="fixed top-0 inset-x-0 z-40 pt-3 sm:pt-4 px-3 sm:px-6 pointer-events-none">
      {/* 2.5px Hairline Scroll Progress Bar */}
      <div className="fixed top-0 inset-x-0 h-[2.5px] z-50 bg-transparent pointer-events-none">
        <div
          ref={progressBarRef}
          style={{ transform: 'scaleX(0)' }}
          className="h-full w-full bg-gradient-primary origin-left rtl:origin-right transition-transform duration-75"
        />
      </div>

      <nav
        aria-label="Main"
        className={`pointer-events-auto mx-auto max-w-[82rem] rounded-full bg-white/95 border border-border/70 px-3 sm:px-5 py-1.5 flex items-center justify-between gap-2 transition-shadow duration-300 ${
          scrolled ? 'shadow-elevated' : 'shadow-soft'
        }`}
      >
        {/* Left: Independent LogoMark + Practice Name */}
        <a
          href="#home"
          className="flex items-center gap-2.5 sm:gap-3 min-w-0 shrink-0 group"
          onClick={() => setMobileOpen(false)}
        >
          <LogoMark size="nav" />
          <div className="hidden sm:flex flex-col min-w-0">
            <span className="font-display font-bold text-sm lg:text-base text-foreground truncate">
              {PRACTICE.doctorName[lang]}
            </span>
            <span className="text-[11px] font-medium text-primary truncate">
              {PRACTICE.specialtyShort[lang]}
            </span>
          </div>
        </a>

        {/* Center: Single-Row Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            if (item.hasDropdown) {
              return (
                <div key={item.id} ref={dropdownRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setServicesDropdownOpen((prev) => !prev)}
                    aria-expanded={servicesDropdownOpen}
                    className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-primary-soft text-primary font-semibold'
                        : 'text-foreground/80 hover:text-primary hover:bg-secondary'
                    }`}
                  >
                    <span>{item.label[lang]}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        servicesDropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {servicesDropdownOpen && (
                    <div className="absolute top-full start-0 mt-3 w-80 rounded-2xl bg-white border border-border shadow-elevated p-2 z-50">
                      <a
                        href="#services"
                        onClick={() => setServicesDropdownOpen(false)}
                        className="block px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-primary hover:bg-primary-soft transition-colors"
                      >
                        {lang === 'fr' ? 'Voir tous les soins' : 'عرض جميع العلاجات'}
                      </a>
                      <div className="my-1 border-t border-border/70" />
                      {SERVICES.map((svc) => (
                        <button
                          key={svc.id}
                          type="button"
                          onClick={() => {
                            setServicesDropdownOpen(false);
                            onOpenBooking(svc.id);
                          }}
                          className="w-full text-start px-3 py-2 rounded-xl hover:bg-secondary transition-colors flex flex-col"
                        >
                          <span className="text-sm font-semibold text-foreground">
                            {svc.title[lang]}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {svc.category[lang]}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-primary-soft text-primary font-semibold'
                    : 'text-foreground/80 hover:text-primary hover:bg-secondary'
                }`}
              >
                {item.label[lang]}
              </a>
            );
          })}
        </div>

        {/* Right: Language Switcher + Primary CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onToggleLang(nextLang)}
            aria-label={lang === 'fr' ? 'Passer en arabe' : 'التبديل إلى الفرنسية'}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-border bg-secondary/70 hover:bg-primary-soft text-xs sm:text-sm font-semibold text-foreground transition-colors"
          >
            <Globe className="w-4 h-4 text-primary" />
            <span>{lang === 'fr' ? 'العربية' : 'FR'}</span>
          </button>

          <a
            href={PRACTICE.phoneHref}
            aria-label={PRACTICE.phoneDisplay}
            className="hidden sm:inline-flex lg:hidden items-center justify-center w-10 h-10 rounded-full border border-border bg-white text-primary hover:bg-primary-soft transition-colors"
          >
            <Phone className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-gradient-primary text-white text-xs sm:text-sm font-semibold shadow-glow hover:opacity-95 transition-opacity whitespace-nowrap"
          >
            <CalendarPlus className="w-4 h-4 shrink-0" />
            <span>{lang === 'fr' ? 'Prendre RDV' : 'حجز موعد'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={lang === 'fr' ? 'Menu' : 'القائمة'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-border bg-white text-foreground hover:bg-secondary transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Floating Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto lg:hidden mx-auto max-w-[82rem] mt-2 rounded-3xl bg-white border border-border shadow-elevated p-4 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMobileOpen(false)}
              className={`block px-4 py-2.5 rounded-2xl text-sm font-semibold transition-colors ${
                activeSection === item.id
                  ? 'bg-primary-soft text-primary'
                  : 'text-foreground hover:bg-secondary'
              }`}
            >
              {item.label[lang]}
            </a>
          ))}
          <div className="pt-2 border-t border-border flex flex-wrap gap-2">
            <a
              href={PRACTICE.phoneHref}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-border bg-secondary text-sm font-semibold text-foreground"
            >
              <Phone className="w-4 h-4 text-primary" />
              <span dir="ltr">{PRACTICE.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
