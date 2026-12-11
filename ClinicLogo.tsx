import React from "react";

interface ClinicLogoProps {
  title: string;
  subtitle: string;
  tone?: "dark" | "light";
}

export const ClinicLogo: React.FC<ClinicLogoProps> = ({
  title,
  subtitle,
  tone = "dark",
}) => {
  const isLight = tone === "light";

  return (
    <span className="inline-flex min-w-0 items-center gap-3 select-none">
      {/* Bab Sebt pointed-arch emblem in soothing clinic sky blue */}
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 ${
          isLight
            ? "bg-white/12 ring-1 ring-white/20"
            : "bg-[#e2f2fc] ring-1 ring-[#bdddf4]"
        }`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 48 48"
          className="h-7 w-7"
          aria-hidden="true"
        >
          <path
            d="M9 46V27C9 13 16 6 24 2c8 4 15 11 15 25v19z"
            fill={isLight ? "#8fd1f6" : "#44a9e3"}
          />
          <path
            d="M16.5 28c2.6 7.4 12.4 7.4 15 0"
            fill="none"
            stroke={isLight ? "#0f3a59" : "#ffffff"}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle
            cx="24"
            cy="15"
            r="2.1"
            fill={isLight ? "#0f3a59" : "#ffffff"}
            fillOpacity="0.88"
          />
        </svg>
      </span>
      <span className="flex min-w-0 flex-col leading-tight">
        <span
          className={`truncate text-base font-bold tracking-tight sm:text-[17px] ${
            isLight ? "text-white" : "text-[#0f2940]"
          }`}
        >
          {title}
        </span>
        <span
          className={`truncate text-[11px] font-medium ${
            isLight ? "text-[#cdeafb]" : "text-[#2c8ec9]"
          }`}
        >
          {subtitle}
        </span>
      </span>
    </span>
  );
};
