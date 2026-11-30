import { useEffect, useState } from 'react';
import { Language, PRACTICE } from './data/practice';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MarqueeRibbons } from './components/MarqueeRibbons';
import { DoctorProfileSection } from './components/DoctorProfileSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { ClinicalCasesSection } from './components/ClinicalCasesSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ConsultationBanner } from './components/ConsultationBanner';
import { Footer } from './components/Footer';
import { AppointmentModal } from './components/AppointmentModal';

export function App() {
  const [lang, setLang] = useState<Language>('fr');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? `${PRACTICE.clinicName.ar} | حسان، الرباط`
        : `${PRACTICE.clinicName.fr} | Rabat - Hassan`;
  }, [lang]);

  const handleOpenBooking = (serviceId?: string) => {
    setSelectedServiceId(serviceId);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header
        lang={lang}
        onToggleLang={setLang}
        onOpenBooking={handleOpenBooking}
      />

      <main className="flex-1">
        <HeroSection lang={lang} onOpenBooking={() => handleOpenBooking()} />
        <MarqueeRibbons lang={lang} />
        <DoctorProfileSection lang={lang} onOpenBooking={() => handleOpenBooking()} />
        <ServicesSection lang={lang} onSelectService={handleOpenBooking} />
        <AboutSection lang={lang} />
        <ClinicalCasesSection lang={lang} onOpenBooking={() => handleOpenBooking()} />
        <ReviewsSection lang={lang} />
        <ConsultationBanner lang={lang} onOpenBooking={() => handleOpenBooking()} />
      </main>

      <Footer lang={lang} onOpenBooking={handleOpenBooking} />

      <AppointmentModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        lang={lang}
        initialServiceId={selectedServiceId}
      />
    </div>
  );
}

export default App;
