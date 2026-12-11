import { Component, ErrorInfo, ReactNode, useEffect, useState } from "react";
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

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<
  { children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Application render error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          dir="rtl"
          className="flex min-h-screen flex-col items-center justify-center bg-[#f4fafe] px-6 text-center text-[#0f2940]"
        >
          <h1 className="text-xl font-bold">حدث خطأ غير متوقع</h1>
          <p className="mt-2 text-sm text-[#3f5d77]">
            نعتذر، تعذّر عرض الصفحة. يرجى إعادة التحميل.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-5 rounded-xl bg-[#3da2de] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#2c8fc9]"
          >
            إعادة التحميل · Recharger
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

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
    <ErrorBoundary>
      <div dir={t.dir} className="min-h-screen bg-[#f4fafe] text-[#0f2940]">
        <Header
          t={t}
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
    </ErrorBoundary>
  );
}

export default App;
