import React from "react";
import { Sparkles } from "lucide-react";
import { SiteCopy } from "../data/content";
import aestheticSmileImg from "../assets/aesthetic-smile.jpg";

interface AestheticBannerProps {
  t: SiteCopy;
  onOpenBooking: (service?: string) => void;
}

export const AestheticBanner: React.FC<AestheticBannerProps> = ({
  t,
  onOpenBooking,
}) => {
  const cosmeticTitle =
    t.services.items.find((s) => s.id === "cosmetic")?.title ??
    t.aesthetic.eyebrow;

  return (
    <section className="bg-[#f4fafe] pb-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-5 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-[#c4e2f6] bg-gradient-to-l from-white via-[#f1f9fe] to-[#dcedfa] shadow-card">
          <div className="grid items-center md:grid-cols-12">
            <div className="p-7 sm:p-11 md:col-span-6 lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#dcedfa] px-3 py-1 text-xs font-bold text-[#15567e]">
                <Sparkles className="h-3.5 w-3.5 text-[#2482b9]" />
                <span>{t.aesthetic.eyebrow}</span>
              </span>
              <h2 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-[#0f2940] sm:text-3xl lg:text-4xl">
                {t.aesthetic.title}
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-[1.85] text-[#3f5d77] sm:text-base">
                {t.aesthetic.description}
              </p>
              <button
                type="button"
                onClick={() => onOpenBooking(cosmeticTitle)}
                className="mt-6 inline-flex h-12 items-center gap-2 rounded-xl bg-[#3da2de] px-6 text-sm font-semibold text-white transition-all hover:bg-[#2c8fc9] hover:shadow-soft"
              >
                <Sparkles className="h-4 w-4 text-[#d3eefc]" />
                <span>{t.aesthetic.cta}</span>
              </button>
            </div>

            <div className="relative h-60 sm:h-72 md:col-span-6 md:h-full md:min-h-[300px] lg:col-span-5">
              <img
                src={aestheticSmileImg}
                alt={t.aesthetic.imageAlt}
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
