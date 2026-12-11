import React, { useState } from "react";
import { ChevronDown, MessageCircle, Phone } from "lucide-react";
import { CLINIC, SiteCopy } from "../data/content";

interface FaqSectionProps {
  t: SiteCopy;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ t }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const waHref = `https://wa.me/${CLINIC.whatsappDigits}?text=${encodeURIComponent(
    t.faq.whatsappQuestionPrefix + " "
  )}`;

  return (
    <section
      id="faq"
      className="border-t border-[#c8e3f5] bg-[#e7f3fc]/75 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Heading & sticky help card */}
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <p className="text-xs font-bold tracking-wider text-[#1e76aa] uppercase">
              {t.faq.eyebrow}
            </p>
            <h2 className="mt-2.5 text-2xl font-bold leading-snug tracking-tight text-[#0f2940] sm:text-3xl">
              {t.faq.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#3f5d77]">
              {t.faq.subtitle}
            </p>

            <div className="mt-6 rounded-3xl border border-[#c8e3f5] bg-white p-6 shadow-card">
              <h3 className="text-base font-bold text-[#0f2940]">
                {t.faq.cardTitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5a7790] sm:text-sm">
                {t.faq.cardDesc}
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#3da2de] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#2c8fc9]"
                >
                  <MessageCircle className="h-4 w-4 text-[#d3eefc]" />
                  <span>{t.faq.cardCta}</span>
                </a>
                <a
                  href={CLINIC.phoneHref}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#c8e3f5] bg-[#f2f9fe] px-4 text-sm font-semibold text-[#13466b] transition-colors hover:bg-[#e2f2fc]"
                >
                  <Phone className="h-4 w-4 text-[#2482b9]" />
                  <span dir="ltr">{CLINIC.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Clean accordion list */}
          <div className="divide-y divide-[#d4e9f7] overflow-hidden rounded-3xl border border-[#c8e3f5] bg-white shadow-card lg:col-span-8">
            {t.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-start transition-colors hover:bg-[#f2f9fe] sm:px-7 sm:py-5"
                  >
                    <span className="text-sm font-bold text-[#0f2940] sm:text-[15px]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4.5 w-4.5 shrink-0 text-[#2482b9] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="animate-fade-in px-5 pb-5 text-sm leading-[1.9] text-[#3f5d77] sm:px-7">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
