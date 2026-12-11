import React, { useState } from "react";
import {
  Activity,
  Baby,
  Calendar,
  Check,
  Crown,
  Scissors,
  Shield,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { ServiceItem, SiteCopy } from "../data/content";

interface ServicesSectionProps {
  t: SiteCopy;
  onOpenBooking: (service?: string) => void;
}

const SERVICE_ICONS: Record<ServiceItem["icon"], React.ElementType> = {
  shield: Shield,
  activity: Activity,
  sparkles: Sparkles,
  crown: Crown,
  align: SlidersHorizontal,
  scissors: Scissors,
  baby: Baby,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  t,
  onOpenBooking,
}) => {
  const [activeId, setActiveId] = useState<string>(t.services.items[0].id);

  const activeService =
    t.services.items.find((s) => s.id === activeId) ?? t.services.items[0];
  const ActiveIcon = SERVICE_ICONS[activeService.icon];

  return (
    <section
      id="services"
      className="border-y border-[#c8e3f5] bg-[#e7f3fc]/85 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-5 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-wider text-[#1e76aa] uppercase">
            {t.services.eyebrow}
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#0f2940] sm:text-4xl">
            {t.services.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#3f5d77] sm:text-base">
            {t.services.subtitle}
          </p>
        </div>

        <p className="mt-7 text-xs font-medium text-[#5a7790]">
          {t.services.hint}
        </p>

        {/* Master-detail layout */}
        <div className="mt-3 grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Selectable services list */}
          <div
            role="tablist"
            aria-label={t.services.title}
            className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {t.services.items.map((service) => {
              const Icon = SERVICE_ICONS[service.icon];
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(service.id)}
                  className={`flex items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-start transition-all ${
                    isSelected
                      ? "border-[#3da2de] bg-[#3da2de] text-white shadow-soft"
                      : "border-[#cde7f8] bg-white/95 text-[#0f2940] hover:border-[#94d0f3] hover:bg-white"
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-[#e2f2fc] text-[#1e76aa]"
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold">
                      {service.title}
                    </span>
                    <span
                      className={`mt-0.5 block truncate text-xs ${
                        isSelected ? "text-[#dff1fc]" : "text-[#5a7790]"
                      }`}
                    >
                      {service.subtitle}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active service detail panel */}
          <div
            key={activeService.id}
            role="tabpanel"
            className="animate-fade-in rounded-3xl border border-[#c8e3f5] bg-white p-6 shadow-card sm:p-9 lg:sticky lg:top-24 lg:col-span-7"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#e2f2fc] text-[#1e76aa]">
                <ActiveIcon className="h-7 w-7" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[#1e76aa]">
                  {activeService.subtitle}
                </p>
                <h3 className="mt-0.5 text-xl font-bold text-[#0f2940] sm:text-2xl">
                  {activeService.title}
                </h3>
              </div>
            </div>

            <p className="mt-6 text-sm leading-[1.95] text-[#3f5d77] sm:text-base">
              {activeService.description}
            </p>

            <ul className="mt-6 space-y-3 border-t border-[#e1eff9] pt-6">
              {activeService.points.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 text-sm font-medium text-[#0f2940]"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e2f2fc] text-[#1e76aa]">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenBooking(activeService.title)}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#3da2de] px-6 text-sm font-semibold text-white transition-all hover:bg-[#2c8fc9] hover:shadow-soft sm:w-auto"
              >
                <Calendar className="h-4 w-4 text-[#d3eefc]" />
                <span>{t.services.bookThis}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
