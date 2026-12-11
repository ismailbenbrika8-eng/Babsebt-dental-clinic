import React from "react";
import { Clock, Feather, MessageSquareText, ShieldCheck } from "lucide-react";
import { SiteCopy, WhyItem } from "../data/content";

interface WhyUsSectionProps {
  t: SiteCopy;
}

const WHY_ICONS: Record<WhyItem["icon"], React.ElementType> = {
  shieldCheck: ShieldCheck,
  messageSquare: MessageSquareText,
  feather: Feather,
  clock: Clock,
};

export const WhyUsSection: React.FC<WhyUsSectionProps> = ({ t }) => {
  return (
    <section id="why" className="bg-[#f4fafe] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-5 lg:px-8">
        {/* Why choose us */}
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-wider text-[#1e76aa] uppercase">
            {t.why.eyebrow}
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#0f2940] sm:text-4xl">
            {t.why.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#3f5d77] sm:text-base">
            {t.why.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.why.items.map((item) => {
            const Icon = WHY_ICONS[item.icon];
            return (
              <div
                key={item.title}
                className="rounded-3xl border border-[#c8e3f5] bg-white p-6 shadow-card transition-shadow hover:shadow-soft"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e2f2fc] text-[#1e76aa]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-base font-bold text-[#0f2940]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3f5d77]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Four clear visit steps */}
        <div className="mt-16 border-t border-[#cde5f5] pt-14 sm:mt-20 sm:pt-16">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[#1e76aa] uppercase">
              {t.why.stepsEyebrow}
            </p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#0f2940] sm:text-3xl">
              {t.why.stepsTitle}
            </h3>
            <p className="mt-2.5 text-sm text-[#3f5d77] sm:text-base">
              {t.why.stepsSubtitle}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.why.steps.map((step) => (
              <div
                key={step.num}
                className="relative rounded-2xl border border-[#c8e3f5] bg-white p-5 shadow-card"
              >
                <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-lg bg-[#3da2de] px-2 font-mono text-xs font-bold text-white">
                  {step.num}
                </span>
                <h4 className="mt-4 text-base font-bold text-[#0f2940]">
                  {step.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5a7790]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Highlighted soft light-blue opening hours band */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-[#b8dff7] bg-gradient-to-l from-[#d6eefc] via-[#e2f3fd] to-[#edf7fe] p-6 text-[#0f2f49] shadow-card sm:p-9">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#b4dcf6] bg-white px-3 py-1 text-xs font-semibold text-[#1f7ab0]">
                <Clock className="h-3.5 w-3.5 text-[#3da2de]" />
                <span>{t.why.hoursBadge}</span>
              </span>
              <h3 className="mt-3 text-2xl font-bold text-[#0f2f49]">
                {t.why.hoursTitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#355d7b] sm:text-sm">
                {t.why.hoursNote}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-2xl border border-[#bde1f8] bg-white/92 px-5 py-4 shadow-xs">
                <p className="text-xs font-semibold text-[#288ac4]">
                  {t.why.weekdaysLabel}
                </p>
                <p className="mt-1.5 text-lg font-bold text-[#0f2f49]">
                  {t.why.weekdaysTime}
                </p>
              </div>
              <div className="rounded-2xl border border-[#bde1f8] bg-white/92 px-5 py-4 shadow-xs">
                <p className="text-xs font-semibold text-[#288ac4]">
                  {t.why.fridayLabel}
                </p>
                <p className="mt-1.5 text-lg font-bold text-[#0f2f49]">
                  {t.why.fridayTime}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
