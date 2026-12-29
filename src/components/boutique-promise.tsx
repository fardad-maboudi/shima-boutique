import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

interface GuaranteeItem {
  title: string;
  description: string;
  icon: ReactNode;
}

const GUARANTEES: readonly GuaranteeItem[] = [
  {
    title: "ارسالِ رایگان",
    description: "برای سفارش‌های بالای ۱۵ میلیون تومان به سراسرِ ایران",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M10 17h4V5H2v12h3" />
        <path d="M14 8h4l4 4v5h-3" />
        <circle cx="7.5" cy="17.5" r="2" />
        <circle cx="16.5" cy="17.5" r="2" />
      </svg>
    ),
  },
  {
    title: "تعویض و بازگشتِ ۷ روزه",
    description: "با حفظِ تگِ اصلی و بسته‌بندیِ اولیه، بدون دغدغه",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M9 14L4 9l5-5" />
        <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
      </svg>
    ),
  },
  {
    title: "پرداختِ امن و اصالت",
    description: "درگاهِ معتبر بانکی با تضمینِ کیفیتِ پوشاکِ ترک",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3l7 3v5c0 5-3.2 8.7-7 10-3.8-1.3-7-5-7-10V6l7-3z" />
        <path d="M9.5 12l1.8 1.8 3.5-3.6" />
      </svg>
    ),
  },
  {
    title: "بسته‌بندیِ هدیه",
    description: "جعبهٔ اختصاصیِ شیما، کاغذِ ابریشمی و کارتِ دست‌نویس",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="8" width="18" height="4" rx="0.5" />
        <path d="M12 8v13" />
        <path d="M5 12v8.5a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5V12" />
        <path d="M7.5 8a2.5 2.5 0 0 1 0-5C10.5 3 12 8 12 8s1.5-5 4.5-5a2.5 2.5 0 0 1 0 5" />
      </svg>
    ),
  },
];

/**
 * Editorial manifesto quote followed by a four-column boutique service guarantee strip.
 */
export function BoutiquePromise() {
  return (
    <>
      {/* ───────────────────────────────────── brand manifesto */}
      <section className="bg-ink text-bone">
        <div className="mx-auto max-w-4xl px-4 py-24 text-center md:px-10 md:py-36">
          <Reveal>
            <blockquote className="text-[26px] font-extralight leading-[1.65] tracking-[-0.01em] text-bone sm:text-[32px] md:text-[42px] md:leading-[1.55]">
              «ما به دنبالِ مدِ گذرا نیستیم؛ قطعاتی برمی‌گزینیم
              <br className="hidden sm:inline" /> که سال‌ها با وقار، شبیهِ شما بمانند.»
            </blockquote>
            <p className="eyebrow mt-8 text-[10px] tracking-[0.38em] text-bronze-2/75">
              Boutique Shima — Lahijan
            </p>
          </Reveal>
        </div>
      </section>

      {/* ───────────────────────────────────── service guarantees */}
      <section className="hairline-b border-ink/10 bg-porcelain">
        <div className="mx-auto max-w-[1680px] px-4 py-14 md:px-10 md:py-20">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-10">
            {GUARANTEES.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 80}
                className="flex flex-col items-center text-center"
              >
                <span className="mb-4 flex h-7 w-7 items-center justify-center text-bronze">
                  {item.icon}
                </span>
                <h3 className="text-[14.5px] font-medium text-ink md:text-[15.5px]">
                  {item.title}
                </h3>
                <p className="mt-1.5 max-w-[240px] text-[12px] font-light leading-6 text-ink/55 md:text-[12.5px]">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
