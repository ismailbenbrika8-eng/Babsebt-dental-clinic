import React, { useEffect, useState } from "react";
import { Calendar, Clock, Globe, MapPin, Menu, Phone, X } from "lucide-react";
import { CLINIC, Lang, SiteCopy } from "../data/content";
import { ClinicLogo } from "./ClinicLogo";

interface HeaderProps {
  t: SiteCopy;
  lang: Lang;
  onToggleLang: () => void;
  onOpenBooking: (service?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  t,
  onToggleLang,
  onOpenBooking,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const links = [
    { href: "#home", label: t.nav.home },
    { href: "#about", label: t.nav.about },
    { href: "#services", label: t.nav.services },
    { href: "#why", label: t.nav.why },
    { href: "#faq", label: t.nav.faq },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <>
      {/* Top soft light-blue info bar (desktop) */}
      <div className="hidden border-b border-[#bfe2f7] bg-[#d8effd] text-xs text-[#14476b] md:block">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between gap-4 px-5 lg:px-8">
          <div className="flex items-center gap-5">
            <a
              href={CLINIC.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0d324d]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#2d92ce]" />
              <span>{t.topStripAddress}</span>
            </a>
            <span className="h-3 w-px bg-[#a8d5f1]" />
            <span className="inline-flex items-center gap-1.5 text-[#1c567e]">
              <Clock className="h-3.5 w-3.5 text-[#2d92ce]" />
              <span>{t.topStripHours}</span>
            </span>
          </div>
          <a
            href={CLINIC.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-[#114264] transition-colors hover:text-[#2482b9]"
          >
            <Phone className="h-3.5 w-3.5 text-[#2d92ce]" />
            <span dir="ltr">{CLINIC.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main sticky translucent white/sky navigation */}
      <header
        className={`sticky top-0 z-40 border-b transition-all duration-300 ${
          scrolled || menuOpen
            ? "border-[#c8e3f5] bg-white/95 shadow-card backdrop-blur-md"
            : "border-[#d4e9f7] bg-[#f7fbfe]/90 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-5 lg:px-8">
          <a href="#home" className="min-w-0">
            <ClinicLogo
              title={t.brandShort}
              subtitle={t.brandSub}
              tone="dark"
            />
          </a>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#345672] transition-colors hover:text-[#1e78ad]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onToggleLang}
              aria-label={t.langSwitchAria}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#c8e3f5] bg-[#eaf5fd] px-3 text-xs font-semibold text-[#13466b] transition-colors hover:border-[#8ec9ee] hover:bg-white sm:h-10"
            >
              <Globe className="h-3.5 w-3.5 text-[#2482b9]" />
              <span>{t.langSwitchLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="hidden h-10 items-center gap-2 rounded-xl bg-[#3da2de] px-4 text-sm font-semibold text-white transition-all hover:bg-[#2c8fc9] hover:shadow-soft md:inline-flex"
            >
              <Calendar className="h-4 w-4 text-[#eaf6fe]" />
              <span>{t.nav.book}</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? t.nav.close : t.nav.menu}
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#c8e3f5] bg-[#eaf5fd] text-[#0f2940] transition-colors hover:bg-white sm:h-10 sm:w-10 lg:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation sheet */}
        {menuOpen && (
          <div className="animate-fade-in max-h-[calc(100dvh-4.2rem)] overflow-y-auto border-t border-[#c8e3f5] bg-white px-4 py-4 shadow-soft lg:hidden">
            <nav className="flex flex-col gap-1">
              {links.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-[#0f2940] transition-colors hover:bg-[#eaf5fd] hover:text-[#1e78ad]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-[#d8ebf8] pt-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenBooking();
                }}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#3da2de] px-4 text-sm font-semibold text-white"
              >
                <Calendar className="h-4 w-4 text-[#d3eefc]" />
                <span>{t.nav.book}</span>
              </button>
              <a
                href={CLINIC.phoneHref}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#c8e3f5] bg-[#eaf5fd] px-4 text-sm font-semibold text-[#13466b]"
              >
                <Phone className="h-4 w-4 text-[#2482b9]" />
                <span dir="ltr">{CLINIC.phoneDisplay}</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
