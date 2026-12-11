import React, { useMemo } from "react";
import {
  ArrowUpLeft,
  ArrowUpRight,
  Calendar,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { CLINIC, SiteCopy, getLiveClinicStatus } from "../data/content";

interface ContactSectionProps {
  t: SiteCopy;
  onOpenBooking: (service?: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  t,
  onOpenBooking,
}) => {
  const { today, isOpen } = useMemo(
    () => getLiveClinicStatus(t.days),
    [t.days]
  );
  const CornerArrow = t.dir === "rtl" ? ArrowUpLeft : ArrowUpRight;
  const waHref = `https://wa.me/${CLINIC.whatsappDigits}`;
  const mapEmbed = `${CLINIC.mapsEmbedUrl}&hl=${t.dir === "rtl" ? "ar" : "fr"}`;

  return (
    <section
      id="contact"
      className="border-t border-[#c8e3f5] bg-[#f4fafe] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-5 lg:px-8">
        {/* Soft airy centered light-blue CTA band */}
        <div className="rounded-3xl border border-[#b4dcf6] bg-gradient-to-br from-[#d3ecfc] via-[#e3f3fe] to-[#c7e8fc] px-6 py-10 text-center text-[#0f2f49] shadow-card sm:px-12 sm:py-14">
          <p className="text-xs font-bold tracking-wider text-[#2281b8] uppercase">
            {t.contact.eyebrow}
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight sm:text-4xl">
            {t.contact.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#315876] sm:text-base">
            {t.contact.subtitle}
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#3da2de] px-7 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#2c8fc9]"
            >
              <Calendar className="h-4 w-4" />
              <span>{t.contact.ctaBook}</span>
            </button>
            <a
              href={CLINIC.phoneHref}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#aed9f4] bg-white px-6 text-sm font-semibold text-[#134a70] transition-colors hover:bg-[#f2f9fe]"
            >
              <Phone className="h-4 w-4 text-[#2d92ce]" />
              <span>{t.contact.ctaCall}</span>
              <span dir="ltr" className="text-[#217cb3]">
                {CLINIC.phoneDisplay}
              </span>
            </a>
          </div>
        </div>

        {/* Contact details + 7-day live schedule */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Contact info rows */}
          <div className="rounded-3xl border border-[#c8e3f5] bg-white p-6 shadow-card sm:p-8 lg:col-span-6">
            <h3 className="text-lg font-bold text-[#0f2940]">
              {t.contact.infoTitle}
            </h3>

            <div className="mt-5 divide-y divide-[#e3f1fa]">
              <div className="flex items-center justify-between gap-3 py-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e2f2fc] text-[#1e76aa]">
                    <Phone className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-[#5a7790]">
                      {t.contact.phoneLabel}
                    </p>
                    <p
                      dir="ltr"
                      className="text-sm font-bold text-[#0f2940] sm:text-base"
                    >
                      {CLINIC.phoneDisplay}
                    </p>
                  </div>
                </div>
                <a
                  href={CLINIC.phoneHref}
                  className="shrink-0 rounded-xl bg-[#3da2de] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2c8fc9]"
                >
                  {t.contact.phoneAction}
                </a>
              </div>

              <div className="flex items-center justify-between gap-3 py-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e2f2fc] text-[#1e76aa]">
                    <MessageCircle className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-[#5a7790]">
                      {t.contact.whatsappLabel}
                    </p>
                    <p
                      dir="ltr"
                      className="text-sm font-bold text-[#0f2940] sm:text-base"
                    >
                      {CLINIC.phoneDisplay}
                    </p>
                  </div>
                </div>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-xl border border-[#c8e3f5] bg-[#eef7fd] px-3.5 py-2 text-xs font-semibold text-[#145078] transition-colors hover:bg-[#dff0fb]"
                >
                  {t.contact.whatsappAction}
                </a>
              </div>

              <div className="flex items-center justify-between gap-3 py-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e2f2fc] text-[#1e76aa]">
                    <MapPin className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-[#5a7790]">
                      {t.contact.addressLabel}
                    </p>
                    <p className="text-sm font-bold text-[#0f2940]">
                      {t.contact.addressValue}
                    </p>
                  </div>
                </div>
                <a
                  href={CLINIC.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-xl border border-[#c8e3f5] bg-[#eef7fd] px-3.5 py-2 text-xs font-semibold text-[#145078] transition-colors hover:bg-[#dff0fb]"
                >
                  {t.contact.directionsAction}
                </a>
              </div>

              <div className="flex items-start gap-3.5 pt-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e2f2fc] text-[#1e76aa]">
                  <Clock className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-xs text-[#5a7790]">
                    {t.contact.hoursShortLabel}
                  </p>
                  <p className="mt-0.5 text-sm font-medium leading-relaxed text-[#0f2940]">
                    {t.contact.hoursShortValue}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 7-day weekly opening hours card */}
          <div className="rounded-3xl border border-[#c8e3f5] bg-white p-6 shadow-card sm:p-8 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-[#0f2940]">
                {t.contact.hoursTitle}
              </h3>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#c8e3f5] bg-[#eef7fd] px-3 py-1 text-xs font-semibold text-[#134a70]">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isOpen ? "bg-[#2fa877]" : "bg-[#c53b3b]"
                  }`}
                />
                <span>{isOpen ? t.contact.openNow : t.contact.closedNow}</span>
              </span>
            </div>

            <ul className="mt-5 divide-y divide-[#e8f3fb]">
              {t.days.map((day) => {
                const isToday = day.key === today.key;
                return (
                  <li
                    key={day.key}
                    className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm ${
                      isToday
                        ? "bg-[#e2f2fc] font-bold text-[#0f2940]"
                        : "text-[#3f5d77]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <span>{day.label}</span>
                      {isToday && (
                        <span className="rounded-md bg-[#3da2de] px-2 py-0.5 text-[10px] font-semibold text-white">
                          {t.contact.todayBadge}
                        </span>
                      )}
                    </span>
                    <span dir="ltr" className="font-mono text-xs sm:text-sm">
                      {day.hours}
                    </span>
                  </li>
                );
              })}
            </ul>

            <p className="mt-4 text-xs text-[#5a7790]">{t.contact.hoursHint}</p>
          </div>
        </div>

        {/* Embedded Google Maps panel */}
        <div
          id="location"
          className="mt-6 overflow-hidden rounded-3xl border border-[#c8e3f5] bg-white shadow-card"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e3f1fa] px-6 py-5">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#1e76aa] uppercase">
                {t.contact.mapEyebrow}
              </p>
              <h3 className="mt-0.5 text-lg font-bold text-[#0f2940]">
                {t.contact.mapTitle}
              </h3>
              <p className="text-xs text-[#5a7790]">{t.contact.mapSubtitle}</p>
            </div>
            <a
              href={CLINIC.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#3da2de] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#2c8fc9] sm:text-sm"
            >
              <span>{t.contact.mapButton}</span>
              <CornerArrow className="h-4 w-4 text-[#d3eefc]" />
            </a>
          </div>
          <div className="h-72 w-full bg-[#e7f3fc] sm:h-88">
            <iframe
              title={t.contact.mapIframeTitle}
              src={mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
