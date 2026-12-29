import { Link } from "react-router-dom";
import { NewsletterForm } from "@/components/newsletter-form";
import { Reveal } from "@/components/reveal";
import siteConfig from "@/config/site";
import { faDigits } from "@/lib/format";
import { countProducts } from "@/lib/store";

const TIMELINE = [
  {
    year: "شروعِ مسیر",
    title: "انتخابِ پوشاکِ ترک",
    text: "آغازِ فعالیتِ بوتیک شیما با تمرکز بر گردآوریِ پوشاکِ منتخبِ ترک و پارچه‌های طبیعی.",
  },
  {
    year: "لاهیجان",
    title: "فروشگاهِ شیشه‌گران",
    text: "گشایشِ بوتیک در خیابان شیشه‌گرانِ لاهیجان، روبه‌روی خیابان نیما با فضای پرویِ اختصاصی.",
  },
  {
    year: "جامعهٔ شیما",
    title: "۲۴ هزار همراه",
    text: "حضورِ فعال در اینستاگرام و تلگرام برای معرفیِ روزانهٔ کالکشن‌ها و مشاورهٔ آنلاین.",
  },
  {
    year: "۱۴۰۴",
    title: "چهار کالکشنِ فصلی",
    text: "عرضهٔ هماهنگِ پوشاکِ پاییز و زمستان برای خریدِ حضوری و ارسالِ سراسری.",
  },
];

const VALUES = [
  {
    title: "تعدادِ محدود",
    text: "هر مدل در تعدادِ محدود وارد می‌شود تا استایلِ شما خاص و متمایز بماند.",
  },
  {
    title: "منتخبِ ترک",
    text: "انتخابِ مستقیم از مجموعه‌های خوش‌دوختِ ترکیه با تمرکز بر پشم، کشمیر و ابریشم.",
  },
  {
    title: "تعویضِ آسان",
    text: "تا ۷ روز امکانِ تعویضِ سایز یا مدل با حفظِ تگ و بسته‌بندیِ اولیه وجود دارد.",
  },
  {
    title: "مشاورهٔ واقعی",
    text: "پیش از خرید، راهنماییِ دقیقِ قد، سرشانه و ست‌کردن را از تیمِ شیما بگیرید.",
  },
];

export default function AboutPage() {
  const total = countProducts();

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div className="relative h-[70svh] min-h-[440px] w-full overflow-hidden">
          <img
            src="https://images.pexels.com/photos/41355006/pexels-photo-41355006.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=1050"
            alt="بوتیک شیما"
            className="absolute inset-0 h-full w-full object-cover animate-slow-zoom"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to top, rgba(22,19,15,0.75), rgba(22,19,15,0.2) 55%, rgba(22,19,15,0.3))",
            }}
          />
          <div className="relative mx-auto flex h-full max-w-[1680px] flex-col justify-end px-4 pb-10 text-bone md:px-10 md:pb-14">
            <div className="flex items-center gap-4">
              <span className="eyebrow text-bronze-2/80">Boutique Shima</span>
              <span className="h-px w-10 bg-bone/40" />
              <span className="eyebrow text-bone/60">Lahijan</span>
            </div>
            <h1 className="mt-5 max-w-3xl text-[36px] font-extralight leading-[1.15] md:text-[64px]">
              عشق به کار، انتخابِ اصیل
            </h1>
            <p className="mt-5 max-w-xl text-[14px] leading-9 text-bone/70 md:text-[15px]">
              {siteConfig.fullName} خانه‌ای برای پوشاکِ منتخبِ ترک و استایلِ ماندگار است؛ در
              لاهیجان، خیابان شیشه‌گران، روبه‌روی خیابان نیما.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1680px] px-4 py-20 md:px-10 md:py-28">
        <Reveal className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <div>
            <div className="flex items-center gap-4">
              <span className="eyebrow text-bronze">۰۱</span>
              <span className="h-px w-10 bg-ink/25" />
              <span className="eyebrow text-ink/40">Origin</span>
            </div>
            <h2 className="mt-5 text-[28px] font-extralight leading-[1.35] md:text-[38px]">
              از عشق به جزئیات،
              <br />
              تا بوتیکِ شیما
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div>
                <p className="text-[30px] font-extralight text-ink md:text-[38px]">
                  {faDigits(total)}
                </p>
                <p className="mt-1 text-[11.5px] text-ink/45">قطعه در فروشگاه</p>
              </div>
              <div>
                <p className="text-[30px] font-extralight text-ink md:text-[38px]">۴</p>
                <p className="mt-1 text-[11.5px] text-ink/45">کالکشنِ فصلی</p>
              </div>
            </div>
          </div>
          <div className="text-[15px] font-light leading-[2] text-ink/70 md:text-[16px]">
            <p>
              در بوتیک شیما، انتخابِ هر لباس با یک پرسشِ ساده شروع می‌شود: آیا این قطعه از نظرِ
              پارچه، دوخت و تن‌خور همان کیفیتی را دارد که سال‌ها در کمدتان بماند؟
            </p>
            <p className="mt-6">
              تمرکزِ ما بر عرضهٔ محصولاتِ برگزیدهٔ ترک و ست‌های فصلی است؛ از پالتوهای پشمی و
              بارانی‌های خوش‌فرم تا کت‌ها، پیراهن‌های ابریشمی و کیف‌های چرمی.
            </p>
            <p className="mt-6">
              چه حضوری در لاهیجان مهمانِ ما باشید و چه از شهرهای دیگر سفارش بدهید، تمامِ
              سفارش‌ها با بسته‌بندیِ اختصاصی و پشتیبانیِ مستقیم ارسال می‌شوند.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="hairline-t border-ink/10 bg-bone-2">
        <div className="mx-auto max-w-[1680px] px-4 py-20 md:px-10 md:py-28">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="eyebrow text-bronze">۰۲</span>
              <span className="h-px w-10 bg-ink/25" />
              <span className="eyebrow text-ink/40">Journey</span>
            </div>
            <h2 className="mt-5 text-[28px] font-extralight md:text-[38px]">مسیرِ بوتیک شیما</h2>
          </Reveal>
          <ol className="mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
            {TIMELINE.map((item, i) => (
              <Reveal as="li" key={item.year} delay={i * 100}>
                <div className="hairline-t pt-6">
                  <p className="text-[13px] tracking-[0.2em] text-bronze">{item.year}</p>
                  <p className="mt-4 text-[18px] font-light text-ink">{item.title}</p>
                  <p className="mt-3 text-[13px] leading-7 text-ink/55">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="bespoke"
        className="mx-auto max-w-[1680px] scroll-mt-32 px-4 py-20 md:px-10 md:py-28"
      >
        <Reveal className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <div className="flex items-center gap-4">
              <span className="eyebrow text-bronze">۰۳</span>
              <span className="h-px w-10 bg-ink/25" />
              <span className="eyebrow text-ink/40">Contact & Visit</span>
            </div>
            <h2 className="mt-5 text-[28px] font-extralight leading-[1.35] md:text-[38px]">
              نشانی و راه‌های ارتباط با شیما
            </h2>
            <p className="mt-6 text-[14.5px] leading-9 text-ink/65">
              برای دیدنِ نزدیکِ کالکشن‌ها، پروِ حضوری و مشاورهٔ استایل می‌توانید به فروشگاهِ
              لاهیجان سر بزنید یا از طریقِ تلفن، اینستاگرام و تلگرام با ما در ارتباط باشید.
            </p>
            <ol className="mt-9 space-y-7">
              <li className="flex gap-5">
                <span className="w-24 shrink-0 text-[12px] tracking-[0.1em] text-bronze">
                  نشانی
                </span>
                <span className="text-[13.5px] leading-8 text-ink/65">{siteConfig.address}</span>
              </li>
              <li className="flex gap-5">
                <span className="w-24 shrink-0 text-[12px] tracking-[0.1em] text-bronze">
                  تلفنِ فروشگاه
                </span>
                <a
                  href={siteConfig.phoneHref}
                  dir="ltr"
                  className="text-[13.5px] leading-8 text-ink/75 transition-colors hover:text-bronze"
                >
                  {siteConfig.phoneRaw}
                </a>
              </li>
              <li className="flex gap-5">
                <span className="w-24 shrink-0 text-[12px] tracking-[0.1em] text-bronze">
                  تلگرام و اینستاگرام
                </span>
                <span className="flex flex-wrap gap-4 text-[13.5px] leading-8">
                  <a
                    href={siteConfig.telegramUrl}
                    target="_blank"
                    rel="noreferrer"
                    dir="ltr"
                    className="text-ink/75 transition-colors hover:text-bronze"
                  >
                    {siteConfig.telegramHandle}
                  </a>
                  <span className="text-ink/25">·</span>
                  <a
                    href={siteConfig.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    dir="ltr"
                    className="text-ink/75 transition-colors hover:text-bronze"
                  >
                    {siteConfig.instagramHandle}
                  </a>
                </span>
              </li>
            </ol>
            <Link
              to="/shop"
              className="mt-10 inline-block bg-ink px-7 py-3.5 text-[13px] text-bone transition-colors hover:bg-bronze"
            >
              مشاهدهٔ فروشگاه
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:gap-5">
            <img
              src="https://images.pexels.com/photos/20578709/pexels-photo-20578709.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=1000"
              alt="استایلِ بوتیک شیما"
              loading="lazy"
              className="img-fade aspect-[4/5] w-full object-cover"
            />
            <img
              src="https://images.pexels.com/photos/34239221/pexels-photo-34239221.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=1000"
              alt="کالکشنِ فصلی شیما"
              loading="lazy"
              className="img-fade mt-8 aspect-[4/5] w-full object-cover"
            />
          </div>
        </Reveal>
      </section>

      <section id="care" className="hairline-t scroll-mt-32 border-ink/10">
        <div className="mx-auto max-w-[1680px] px-4 py-20 md:px-10 md:py-28">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="eyebrow text-bronze">۰۴</span>
              <span className="h-px w-10 bg-ink/25" />
              <span className="eyebrow text-ink/40">Before You Buy</span>
            </div>
            <h2 className="mt-5 text-[28px] font-extralight md:text-[38px]">
              چهار اصلِ ما، پیش از خرید
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value, i) => (
              <Reveal key={value.title} delay={i * 90}>
                <div className="hairline-t pt-6">
                  <p className="text-[17px] font-light text-ink">{value.title}</p>
                  <p className="mt-3 text-[13px] leading-7 text-ink/55">{value.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-bone">
        <div className="mx-auto grid max-w-[1680px] items-center gap-12 px-4 py-20 md:grid-cols-2 md:px-10 md:py-28">
          <Reveal>
            <span className="eyebrow text-bronze-2/80">Stay Close</span>
            <h2 className="mt-5 text-[28px] font-extralight leading-[1.35] md:text-[38px]">
              خبرنامهٔ بوتیک شیما
            </h2>
            <p className="mt-5 max-w-md text-[14px] leading-9 text-bone/60">
              اطلاع‌رسانیِ کالکشن‌های جدید و پیشنهادهای فصلی — ماهی دو نامه، نه بیشتر.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="max-w-md lg:ms-auto">
              <NewsletterForm tone="dark" />
              <p className="mt-5 text-[11.5px] leading-7 text-bone/40">
                با عضویت، با شرایطِ استفاده و سیاستِ حریمِ خصوصیِ بوتیک شیما موافقت می‌کنید.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
