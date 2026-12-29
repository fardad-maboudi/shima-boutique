import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export function SectionHead({
  index,
  eyebrow,
  title,
  latin,
  description,
  href,
  hrefLabel = "مشاهدهٔ همه",
  tone = "light",
}: {
  index: string;
  eyebrow: string;
  title: string;
  latin?: string;
  description?: ReactNode;
  href?: string;
  hrefLabel?: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div
      className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${
        dark ? "text-bone" : "text-ink"
      }`}
    >
      <div className="max-w-2xl">
        <div className="flex items-center gap-4">
          <span className={`eyebrow ${dark ? "text-bronze-2/80" : "text-bronze"}`}>{index}</span>
          <span className={`h-px w-10 ${dark ? "bg-bone/30" : "bg-ink/25"}`} />
          <span className={`eyebrow ${dark ? "text-bone/40" : "text-ink/40"}`}>{eyebrow}</span>
        </div>
        <h2 className="mt-5 text-[30px] font-light leading-[1.25] tracking-[-0.01em] md:text-[44px]">
          {title}
        </h2>
        {latin ? (
          <p className={`eyebrow mt-3 ${dark ? "text-bone/35" : "text-ink/30"}`}>{latin}</p>
        ) : null}
        {description ? (
          <div
            className={`mt-5 max-w-xl text-[14px] leading-8 ${
              dark ? "text-bone/60" : "text-ink/60"
            }`}
          >
            {description}
          </div>
        ) : null}
      </div>
      {href ? (
        <Link
          to={href}
          className={`group inline-flex shrink-0 items-center gap-3 border-b pb-1.5 text-[13px] transition-colors ${
            dark
              ? "border-bone/30 text-bone hover:border-bronze-2 hover:text-bronze-2"
              : "border-ink/25 text-ink hover:border-bronze hover:text-bronze"
          }`}
        >
          {hrefLabel}
          <span className="transition-transform duration-500 group-hover:-translate-x-1">←</span>
        </Link>
      ) : null}
    </div>
  );
}
