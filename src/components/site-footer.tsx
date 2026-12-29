import { Link } from "react-router-dom";
import siteConfig from "@/config/site";
import type { Category, Collection } from "@/lib/types";
import { NewsletterForm } from "./newsletter-form";

export function SiteFooter({
  categories,
  collections,
}: {
  categories: Category[];
  collections: Collection[];
}) {
  return (
    <footer className="relative overflow-hidden bg-ink text-bone">
      {/* giant brand marquee */}
      <div className="hairline-b overflow-hidden border-bone/15 py-10">
        <div dir="ltr" className="flex w-max animate-marquee-slow items-center gap-14">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-14">
              {Array.from({ length: 4 }).map((_, i) => (
                <span key={`${dup}-${i}`} className="flex items-center gap-14">
                  <img
                    src={siteConfig.logoUrl}
                    alt={siteConfig.name}
                    className="h-14 w-auto object-contain opacity-90 brightness-0 invert md:h-20"
                  />
                  <span className="eyebrow text-[10px] text-bronze-2/70">
                    {siteConfig.brandLatin}
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1680px] px-4 py-16 md:px-10 md:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <p className="eyebrow text-bronze-2/70">Newsletter</p>
            <h3 className="mt-4 text-[22px] font-light leading-9 text-bone">
              عضویت در خبرنامهٔ شیما
            </h3>
            <p className="mt-3 text-[13px] leading-7 text-bone/55">
              اطلاع‌رسانیِ کالکشن‌های جدید، پیشنهادهای ویژه و یادداشت‌های استایل — ماهی دو نامه،
              نه بیشتر.
            </p>
            <div className="mt-7 max-w-xs">
              <NewsletterForm tone="dark" />
            </div>
          </div>

          <FooterColumn
            title="فروشگاه"
            links={[
              { label: "همهٔ محصولات", href: "/shop" },
              ...categories.slice(0, 5).map((c) => ({
                label: c.title,
                href: `/shop?category=${c.slug}`,
              })),
            ]}
          />

          <FooterColumn
            title="کالکشن‌ها"
            links={[
              ...collections.map((c) => ({
                label: c.title,
                href: `/collections/${c.slug}`,
              })),
              { label: "مجلهٔ شیما", href: "/journal" },
            ]}
          />

          <FooterColumn
            title="بوتیک شیما"
            links={[
              { label: "دربارهٔ شیما", href: "/about" },
              { label: "استایل و مشاوره", href: "/about#bespoke" },
              { label: "راهنمایِ خرید", href: "/about#care" },
              { label: "سفارشِ من", href: "/checkout" },
            ]}
          />
        </div>

        <div className="mt-16 grid gap-8 border-t border-bone/15 pt-10 text-[12.5px] text-bone/50 md:grid-cols-3">
          <div className="space-y-1.5 leading-7">
            <p className="eyebrow text-bone/40">Boutique</p>
            <p>{siteConfig.address}</p>
            <p>{siteConfig.hours}</p>
          </div>
          <div className="space-y-1.5 leading-7">
            <p className="eyebrow text-bone/40">Contact</p>
            <p dir="ltr" className="text-end md:text-start">
              <a href={siteConfig.phoneHref} className="transition-colors hover:text-bone">
                {siteConfig.phoneRaw}
              </a>
            </p>
            <p dir="ltr" className="text-end md:text-start">
              <a
                href={siteConfig.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-bone"
              >
                {siteConfig.telegramHandle}
              </a>
              {" · "}
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-bone"
              >
                {siteConfig.instagramHandle}
              </a>
            </p>
          </div>
          <div className="space-y-1.5 leading-7">
            <p className="eyebrow text-bone/40">Services</p>
            <p>ارسالِ سراسری · تعویض و مرجوعیِ ۷ روزه</p>
            <p>انتخاب‌های ویژهٔ پوشاکِ ترک</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-bone/10 pt-7 text-[11.5px] text-bone/35 md:flex-row md:items-center md:justify-between">
          <p>© ۱۴۰۴ بوتیک شیما (shima شیما) — همهٔ حقوق محفوظ است.</p>
          <div className="flex flex-wrap items-center gap-5">
            <span>پرداختِ امن</span>
            <span className="text-bone/20">·</span>
            <span>لاهیجان، خیابان شیشه‌گران</span>
            <span className="text-bone/20">·</span>
            <span>پوشاکِ منتخبِ ترک</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="eyebrow text-bronze-2/70">{title}</p>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={`${link.href}-${link.label}`}>
            <Link
              to={link.href}
              className="link-line text-[13.5px] text-bone/70 transition-colors hover:text-bone"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
