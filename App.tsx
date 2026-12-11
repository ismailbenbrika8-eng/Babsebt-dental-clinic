import { useEffect, useState } from "react";
import { CONTENT, Lang } from "./data/content";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { AboutSection } from "./components/AboutSection";
import { ServicesSection } from "./components/ServicesSection";
import { WhyUsSection } from "./components/WhyUsSection";
import { AestheticBanner } from "./components/AestheticBanner";
import { FaqSection } from "./components/FaqSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { BookingModal } from "./components/BookingModal";

export function App() {
  const [lang, setLang] = useState<Lang>("ar");
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState("");

  const t = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    document.title = t.docTitle;
  }, [lang, t.dir, t.docTitle]);

  const handleOpenBooking = (service?: string) => {
    setBookingService(service ?? "");
    setBookingOpen(true);
  };

  const handleToggleLang = () => {
    setLang((prev) => (prev === "ar" ? "fr" : "ar"));
  };

  return (
    <div dir={t.dir} className="min-h-screen bg-[#f4fafe] text-[#0f2940]">
      <Header
        t={t}
        lang={lang}
        onToggleLang={handleToggleLang}
        onOpenBooking={handleOpenBooking}
      />
      <main>
        <Hero t={t} onOpenBooking={handleOpenBooking} />
        <AboutSection t={t} onOpenBooking={handleOpenBooking} />
        <ServicesSection t={t} onOpenBooking={handleOpenBooking} />
        <WhyUsSection t={t} />
        <AestheticBanner t={t} onOpenBooking={handleOpenBooking} />
        <FaqSection t={t} />
        <ContactSection t={t} onOpenBooking={handleOpenBooking} />
      </main>
      <Footer t={t} onOpenBooking={handleOpenBooking} />
      <BookingModal
        open={bookingOpen}
        initialService={bookingService}
        t={t}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}

export default App;
