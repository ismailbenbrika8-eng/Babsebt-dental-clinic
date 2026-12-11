import React from "react";
import { ArrowUp, Calendar, Clock, MapPin, Phone } from "lucide-react";
import { CLINIC, SiteCopy } from "../data/content";
import { ClinicLogo } from "./ClinicLogo";

interface FooterProps {
  t: SiteCopy;
  onOpenBooking: (service?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ t, onOpenBooking }) => {
  const year = new Date().getFullYear();

  return (
    <>
      <footer className="bg-[#236f9e] text-[#f0f8fe]">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-5 lg:px-8">
          <div className="grid grid-cols-1 gap-10 border-b border-white/14 pb-10 sm:grid-cols-2 md:grid-cols-12">
            <div className="sm:col-span-2 md:col-span-5">
              <ClinicLogo
                title={t.brandShort}
                subtitle={t.brandSub}
                tone="light"
              />
              <p className="mt-4 max-w-sm text-xs leading-[1.9] text-[#e4f3fd] sm:text-sm">
                {t.footer.about}
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-bold tracking-wider text-[#9bd1f2] uppercase">
                {t.footer.quickLinks}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#dceefa]">
                <li>
                  <a href="#home" className="hover:text-white">
                    {t.nav.home}
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white">
                    {t.nav.about}
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white">
                    {t.nav.services}
                  </a>
                </li>
                <li>
                  <a href="#why" className="hover:text-white">
                    {t.nav.why}
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white">
                    {t.nav.faq}
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white">
                    {t.nav.contact}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-bold tracking-wider text-[#9bd1f2] uppercase">
                {t.footer.contactTitle}
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#dceefa]">
                <li>
                  <a
                    href={CLINIC.phoneHref}
                    className="inline-flex items-center gap-2.5 hover:text-white"
                  >
                    <Phone className="h-4 w-4 text-[#8ec9ee]" />
                    <span dir="ltr" className="font-semibold">
                      {CLINIC.phoneDisplay}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={CLINIC.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-white"
                  >
                    <MapPin className="h-4 w-4 text-[#8ec9ee]" />
                    <span>{t.contact.addressValue}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5 text-xs leading-relaxed text-[#cde5f7]">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8ec9ee]" />
                  <span>{t.contact.hoursShortValue}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 pt-6 text-xs text-[#d8eefc] sm:flex-row">
            <p>
              © {year} {t.footer.copyright}
            </p>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-white/18"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5 text-[#a9dbf7]" />
            </a>
          </div>
        </div>
      </footer>

      {/* Fixed mobile bottom action bar */}
      <div className="safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-[#c8e3f5] bg-white/95 px-3 pt-2.5 shadow-soft backdrop-blur-md md:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2.5">
          <a
            href={CLINIC.phoneHref}
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl border border-[#c8e3f5] bg-[#eef7fd] px-4 text-sm font-bold text-[#134a70]"
          >
            <Phone className="h-4 w-4 text-[#2482b9]" />
            <span>{t.mobileDock.call}</span>
          </a>
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#3da2de] px-4 text-sm font-bold text-white"
          >
            <Calendar className="h-4 w-4 text-[#d3eefc]" />
            <span>{t.mobileDock.book}</span>
          </button>
        </div>
      </div>
    </>
  );
};
