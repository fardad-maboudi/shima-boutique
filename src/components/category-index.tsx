import { useState } from "react";
import { Link } from "react-router-dom";
import type { Category } from "@/lib/types";

export function CategoryIndex({ categories }: { categories: Category[] }) {
  const [active, setActive] = useState<Category | null>(null);

  return (
    <div className="relative" onMouseLeave={() => setActive(null)}>
      <ul className="divide-y divide-ink/10">
        {categories.map((category, i) => {
          const index = new Intl.NumberFormat("fa-IR", {
            minimumIntegerDigits: 2,
          }).format(i + 1);
          return (
            <li key={category.slug}>
              <Link
                to={`/shop?category=${category.slug}`}
                onMouseEnter={() => setActive(category)}
                className="group flex items-center gap-5 py-6 md:gap-8 md:py-8"
              >
                <span className="w-8 shrink-0 text-[11px] tracking-[0.18em] text-ink/30">
                  {index}
                </span>
                <span className="flex-1">
                  <span className="block text-[19px] font-light text-ink transition-colors group-hover:text-bronze md:text-[26px]">
                    {category.title}
                  </span>
                  <span className="mt-1 block text-[12px] text-ink/45 md:text-[13px]">
                    {category.tagline}
                  </span>
                </span>
                <span className="eyebrow hidden shrink-0 text-[9px] text-ink/25 md:block">
                  {category.titleLatin}
                </span>
                <span className="shrink-0 text-ink/30 transition-all duration-500 group-hover:-translate-x-1 group-hover:text-bronze">
                  ←
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="pointer-events-none sticky bottom-8 hidden justify-center md:flex">
        <div
          className={`img-fade relative h-[300px] w-[230px] overflow-hidden bg-bone-2 shadow-[0_24px_60px_rgba(22,19,15,0.14)] transition-all duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
            active
              ? "translate-y-0 opacity-100 blur-0"
              : "pointer-events-none translate-y-6 opacity-0 blur-[2px]"
          }`}
        >
          {active?.image ? (
            <img src={active.image} alt={active.title} className="h-full w-full object-cover" />
          ) : null}
          {active ? (
            <span className="absolute bottom-0 start-0 bg-porcelain/90 px-3 py-1.5 text-[11px] text-ink backdrop-blur">
              {active.titleLatin}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
