import React from "react";
import {
  ArrowUpLeft,
  ArrowUpRight,
  Calendar,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { CLINIC, SiteCopy } from "../data/content";
import heroRoomImg from "../assets/hero-room.jpg";

interface HeroProps {
  t: SiteCopy;
  onOpenBooking: (service?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ t, onOpenBooking }) => {
  const isRtl = t.dir === "rtl";
  const CornerArrow = isRtl ? ArrowUpLeft : ArrowUpRight;

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#c5e4f8] bg-gradient-to-b from-[#eaf6fe] via-[#d9effd] to-[#c9e8fc] text-[#0f2f49]"
    >
      {/* Gentle luminous white-sky ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 start-1/4 h-80 w-80 rounded-full bg-white/65 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 end-10 h-72 w-72 rounded-full bg-[#8dd1f7]/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-5 sm:pb-16 sm:pt-14 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial intro column */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#b4dcf6] bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-[#185a86] shadow-xs backdrop-blur-xs">
              <span className="h-2 w-2 rounded-full bg-[#2fa877]" />
              <span>{t.hero.badge}</span>
            </span>

            <h1 className="mt-5 text-3xl font-bold leading-[1.2] tracking-tight text-[#0d2c45] sm:text-5xl lg:text-[3.35rem]">
              <span className="block text-xl font-medium text-[#2786bf] sm:text-2xl lg:text-[1.65rem]">
                {t.hero.welcomePrefix}
              </span>
              <span className="mt-1.5 block">{t.hero.title}</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-[1.85] text-[#2e5573] sm:text-base lg:text-[1.04rem]">
              {t.hero.lead}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex h-13 items-center justify-center gap-2.5 rounded-2xl bg-[#3da2de] px-6 text-sm font-bold text-white shadow-[0_12px_28px_-10px_rgba(44,143,201,0.55)] transition-all hover:bg-[#2c8fc9] active:scale-[0.99] sm:px-7 sm:text-base"
              >
                <Calendar className="h-4.5 w-4.5" />
                <span>{t.hero.ctaBook}</span>
                <span className="rounded-lg bg-white/20 px-2 py-0.5 text-[11px] font-semibold text-white">
                  {t.hero.ctaSub}
                </span>
              </button>

              <a
                href="#services"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-2xl border border-[#b2dbf5] bg-white/85 px-6 text-sm font-semibold text-[#134a70] transition-colors hover:bg-white sm:text-base"
              >
                <span>{t.hero.ctaServices}</span>
              </a>
            </div>

            {/* Subtle reassuring metadata tags */}
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-[#b4dcf6] pt-6 text-xs font-medium text-[#24567a] sm:text-[13px]">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[#3095d1]" />
                <span>{t.hero.specialtyTag}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#3095d1]" />
                <span>{t.hero.locationTag}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#3095d1]" />
                <span>{t.hero.hoursTag}</span>
              </span>
            </div>
          </div>

          {/* Framed bright clinic room photo with subtle floating cards */}
          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <div className="relative overflow-hidden rounded-3xl border-2 border-white bg-[#e4f3fc] shadow-soft">
              <img
                src={heroRoomImg}
                alt={t.hero.imageAlt}
                className="aspect-[4/5] w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#195780]/28 via-transparent to-transparent" />

              {/* Bottom caption card inside frame */}
              <div className="float-a absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-[#c6e5f9] bg-white/92 px-4 py-3 shadow-card backdrop-blur-md">
                <div>
                  <p className="text-xs font-medium text-[#2b8ec9]">
                    {t.hero.floatTop}
                  </p>
                  <p className="text-sm font-bold text-[#0f2f49]">
                    {t.hero.floatBottom}
                  </p>
                </div>
                <a
                  href={CLINIC.phoneHref}
                  aria-label={t.hero.callLabel}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3da2de] text-white transition-colors hover:bg-[#2c8fc9]"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Subtle top floating sterilization pill */}
            <div className="float-b absolute top-3 start-3 inline-flex items-center gap-2 rounded-2xl border border-[#c5e4f8] bg-white/95 px-3.5 py-2 text-xs font-semibold text-[#0f2f49] shadow-card backdrop-blur-sm sm:-start-4 sm:top-6">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#e5f4fe] text-[#2d92ce]">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <span>{t.hero.sterileTag}</span>
            </div>
          </div>
        </div>

        {/* Clean 4-column quick-info strip */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-3.5 rounded-2xl border border-[#b9dff7] bg-white/86 p-4 shadow-xs backdrop-blur-xs">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e4f3fd] text-[#2d92ce]">
              <MapPin className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-[#527591]">
                {t.hero.strip.addressLabel}
              </p>
              <p className="truncate text-sm font-semibold text-[#0f2f49]">
                {t.hero.strip.addressValue}
              </p>
            </div>
          </div>

          <a
            href={CLINIC.phoneHref}
            className="group flex items-center gap-3.5 rounded-2xl border border-[#b9dff7] bg-white/86 p-4 shadow-xs backdrop-blur-xs transition-colors hover:border-[#7ac5f0] hover:bg-white"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e4f3fd] text-[#2d92ce]">
              <Phone className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-[#527591]">
                {t.hero.strip.phoneLabel}
              </p>
              <p
                dir="ltr"
                className="truncate text-sm font-semibold text-[#0f2f49] group-hover:text-[#2787c0]"
              >
                {CLINIC.phoneDisplay}
              </p>
            </div>
          </a>

          <a
            href="#contact"
            className="group flex items-center gap-3.5 rounded-2xl border border-[#b9dff7] bg-white/86 p-4 shadow-xs backdrop-blur-xs transition-colors hover:border-[#7ac5f0] hover:bg-white"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e4f3fd] text-[#2d92ce]">
              <Clock className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-[#527591]">
                {t.hero.strip.hoursLabel}
              </p>
              <p className="truncate text-sm font-semibold text-[#0f2f49] group-hover:text-[#2787c0]">
                {t.hero.strip.hoursValue}
              </p>
            </div>
          </a>

          <a
            href={CLINIC.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 rounded-2xl border border-[#b9dff7] bg-white/86 p-4 shadow-xs backdrop-blur-xs transition-colors hover:border-[#7ac5f0] hover:bg-white"
          >
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-[#527591]">
                {t.hero.strip.mapLabel}
              </p>
              <p className="truncate text-sm font-semibold text-[#2381b8] group-hover:text-[#186898]">
                {t.hero.strip.mapValue}
              </p>
            </div>
            <CornerArrow className="h-4 w-4 shrink-0 text-[#3da2de] transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
