import React from "react";
import { Calendar, Clock, ShieldCheck, Users } from "lucide-react";
import { SiteCopy } from "../data/content";
import sterileToolsImg from "../assets/sterile-tools.jpg";

interface AboutSectionProps {
  t: SiteCopy;
  onOpenBooking: (service?: string) => void;
}

const ICONS = {
  users: Users,
  shieldCheck: ShieldCheck,
  clock: Clock,
};

export const AboutSection: React.FC<AboutSectionProps> = ({
  t,
  onOpenBooking,
}) => {
  return (
    <section id="about" className="bg-[#f4fafe] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-5 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Sterilization & clinical craft image */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-[#c8e3f5] bg-[#e7f3fc] shadow-card">
              <img
                src={sterileToolsImg}
                alt={t.about.imageAlt}
                className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#103d5c]/70 via-transparent to-transparent" />
              <div className="absolute inset-x-5 bottom-5 text-white">
                <p className="text-base font-bold">{t.about.captionTitle}</p>
                <p className="text-xs text-[#cdeafd]">{t.about.captionSub}</p>
              </div>
            </div>
          </div>

          {/* Copy & three clean clinic pillars */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-wider text-[#1e76aa] uppercase">
              {t.about.eyebrow}
            </p>
            <h2 className="mt-2.5 text-2xl font-bold leading-snug tracking-tight text-[#0f2940] sm:text-4xl">
              {t.about.title}
            </h2>
            <p className="mt-4 text-base font-medium leading-relaxed text-[#143754]">
              {t.about.lead}
            </p>
            <p className="mt-3 text-sm leading-[1.9] text-[#3f5d77] sm:text-[15px]">
              {t.about.p1}
            </p>
            <p className="mt-3 text-sm leading-[1.9] text-[#3f5d77] sm:text-[15px]">
              {t.about.p2}
            </p>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {t.about.pillars.map((pillar) => {
                const Icon = ICONS[pillar.icon];
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-[#c8e3f5] bg-white p-4 shadow-card"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e2f2fc] text-[#1e76aa]">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <h3 className="mt-3 text-sm font-bold text-[#0f2940]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5a7790]">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <blockquote className="mt-6 rounded-2xl border-s-4 border-[#3397d1] bg-[#e4f2fb] px-4 py-3.5 text-sm font-semibold text-[#144f75]">
              {t.about.mission}
            </blockquote>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#3da2de] px-6 text-sm font-semibold text-white transition-all hover:bg-[#2c8fc9] hover:shadow-soft"
              >
                <Calendar className="h-4 w-4 text-[#d3eefc]" />
                <span>{t.about.cta}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
