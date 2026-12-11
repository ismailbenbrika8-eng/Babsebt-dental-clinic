import React, { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Edit3,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { CLINIC, SiteCopy } from "../data/content";

interface BookingModalProps {
  open: boolean;
  initialService: string;
  t: SiteCopy;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  open,
  initialService,
  t,
  onClose,
}) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [day, setDay] = useState("");
  const [service, setService] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      setService(initialService || t.booking.serviceGeneral);
      setDay(t.booking.daySoonest);
      setErrors({});
      setSubmitted(false);
    }
  }, [open, initialService, t.booking.serviceGeneral, t.booking.daySoonest]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const chosenDay = day || t.booking.daySoonest;
  const chosenService = service || t.booking.serviceGeneral;

  const summaryMessage = [
    t.booking.waIntro,
    `${t.booking.waName}: ${name.trim()}`,
    `${t.booking.waPhone}: ${phone.trim()}`,
    `${t.booking.waDay}: ${chosenDay}`,
    `${t.booking.waService}: ${chosenService}`,
  ].join("\n");

  const whatsappUrl = `https://wa.me/${CLINIC.whatsappDigits}?text=${encodeURIComponent(
    summaryMessage
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: { name?: string; phone?: string } = {};
    const digits = phone.replace(/\D/g, "");

    if (name.trim().length < 2) {
      next.name = t.booking.errorName;
    }
    if (digits.length < 10 || digits.length > 13) {
      next.phone = t.booking.errorPhone;
    }

    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSubmitted(true);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="overlay-in fixed inset-0 z-50 flex items-end justify-center bg-[#0f3450]/55 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sheet-in max-h-[92dvh] w-full overflow-y-auto rounded-t-3xl border border-[#c8e3f5] bg-white text-[#0f2940] shadow-soft sm:max-w-lg sm:rounded-3xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#d6eaf8] bg-[#f4fafe]/95 px-5 py-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-2.5">
            <h2
              id="booking-modal-title"
              className="text-lg font-bold text-[#0f2940]"
            >
              {t.booking.title}
            </h2>
            <span className="rounded-full bg-[#e2f2fc] px-2.5 py-0.5 text-[11px] font-semibold text-[#1b6d9e]">
              {t.booking.badge}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.booking.closeAria}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#c8e3f5] bg-[#eaf5fd] text-[#0f2940] transition-colors hover:bg-white"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {!submitted ? (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="modal-name"
                  className="mb-1.5 block text-xs font-bold text-[#0f2940]"
                >
                  {t.booking.nameLabel}
                </label>
                <input
                  id="modal-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name)
                      setErrors((p) => ({ ...p, name: undefined }));
                  }}
                  placeholder={t.booking.namePlaceholder}
                  className={`field ${errors.name ? "field-error" : ""}`}
                />
                {errors.name && (
                  <p className="mt-1 text-xs font-medium text-[#c53b3b]">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="modal-phone"
                  className="mb-1.5 block text-xs font-bold text-[#0f2940]"
                >
                  {t.booking.phoneLabel}
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  dir="ltr"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone)
                      setErrors((p) => ({ ...p, phone: undefined }));
                  }}
                  placeholder={t.booking.phonePlaceholder}
                  className={`field ${
                    t.dir === "rtl" ? "text-right" : "text-left"
                  } ${errors.phone ? "field-error" : ""}`}
                />
                {errors.phone && (
                  <p className="mt-1 text-xs font-medium text-[#c53b3b]">
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Day & Service */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="modal-day"
                    className="mb-1.5 block text-xs font-bold text-[#0f2940]"
                  >
                    {t.booking.dayLabel}
                  </label>
                  <select
                    id="modal-day"
                    value={chosenDay}
                    onChange={(e) => setDay(e.target.value)}
                    className="field cursor-pointer"
                  >
                    <option value={t.booking.daySoonest}>
                      {t.booking.daySoonest}
                    </option>
                    {t.days.map((d) => (
                      <option key={d.key} value={`${d.label} (${d.hours})`}>
                        {d.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="modal-service"
                    className="mb-1.5 block text-xs font-bold text-[#0f2940]"
                  >
                    {t.booking.serviceLabel}
                  </label>
                  <select
                    id="modal-service"
                    value={chosenService}
                    onChange={(e) => setService(e.target.value)}
                    className="field cursor-pointer"
                  >
                    <option value={t.booking.serviceGeneral}>
                      {t.booking.serviceGeneral}
                    </option>
                    {t.services.items.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Hours note */}
              <div className="flex items-start gap-2 rounded-xl border border-[#c4e2f6] bg-[#ebf6fd] px-3.5 py-2.5 text-[11px] leading-relaxed text-[#15567e]">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2482b9]" />
                <span>{t.booking.hoursNote}</span>
              </div>

              <button
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#3da2de] px-5 text-sm font-bold text-white transition-all hover:bg-[#2c8fc9] hover:shadow-soft"
              >
                <Calendar className="h-4 w-4 text-[#d3eefc]" />
                <span>{t.booking.submit}</span>
              </button>

              <p className="text-center text-xs text-[#5a7790]">
                {t.booking.orCall}{" "}
                <a
                  href={CLINIC.phoneHref}
                  dir="ltr"
                  className="font-bold text-[#145580] underline decoration-[#66b8e8] underline-offset-4"
                >
                  {CLINIC.phoneDisplay}
                </a>
              </p>
            </form>
          ) : (
            <div className="animate-fade-in text-center">
              <div className="mx-auto flex h-13 w-13 items-center justify-center rounded-2xl bg-[#2fa877]/15 text-[#2fa877]">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="mt-3 text-xl font-bold text-[#0f2940]">
                {t.booking.confirmedTitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#3f5d77] sm:text-sm">
                {t.booking.confirmedDesc}
              </p>

              {/* Summary card */}
              <div className="mt-5 rounded-2xl border border-[#c8e3f5] bg-[#f4fafe] p-4 text-start">
                <p className="text-[11px] font-bold text-[#1e76aa]">
                  {t.booking.summaryTitle}
                </p>
                <dl className="mt-2.5 divide-y divide-[#deedf8] text-xs sm:text-sm">
                  <div className="flex justify-between gap-3 py-2">
                    <dt className="text-[#5a7790]">{t.booking.waName}</dt>
                    <dd className="font-bold text-[#0f2940]">{name.trim()}</dd>
                  </div>
                  <div className="flex justify-between gap-3 py-2">
                    <dt className="text-[#5a7790]">{t.booking.waPhone}</dt>
                    <dd dir="ltr" className="font-bold text-[#0f2940]">
                      {phone.trim()}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 py-2">
                    <dt className="text-[#5a7790]">{t.booking.waDay}</dt>
                    <dd className="font-bold text-[#0f2940]">{chosenDay}</dd>
                  </div>
                  <div className="flex justify-between gap-3 py-2">
                    <dt className="text-[#5a7790]">{t.booking.waService}</dt>
                    <dd className="font-bold text-[#0f2940]">
                      {chosenService}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Scannable WhatsApp QR code on desktop/tablet */}
              <div className="mt-4 hidden flex-col items-center rounded-2xl border border-[#c8e3f5] bg-[#f4fafe] px-4 py-4 sm:flex">
                <QRCodeSVG
                  value={whatsappUrl}
                  size={126}
                  bgColor="#ffffff"
                  fgColor="#0f2940"
                  level="M"
                  title={t.booking.qrAlt}
                  className="rounded-lg bg-white p-1.5"
                />
                <p className="mt-2.5 text-[11px] text-[#5a7790]">
                  {t.booking.qrHint}
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#3da2de] px-5 text-sm font-bold text-white transition-colors hover:bg-[#2c8fc9]"
                >
                  <MessageCircle className="h-4.5 w-4.5 text-[#d3eefc]" />
                  <span>{t.booking.sendWhatsapp}</span>
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={CLINIC.phoneHref}
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-[#c8e3f5] bg-[#eef7fd] px-3 text-xs font-semibold text-[#145078] transition-colors hover:bg-[#dff0fb]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#2482b9]" />
                    <span>{t.booking.callClinic}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-[#c8e3f5] bg-[#eef7fd] px-3 text-xs font-semibold text-[#145078] transition-colors hover:bg-[#dff0fb]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2fa877]" />
                        <span>{t.booking.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#2482b9]" />
                        <span>{t.booking.copyDetails}</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-1 inline-flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold text-[#1e76aa] hover:text-[#0f2940]"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>{t.booking.editRequest}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
