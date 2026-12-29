import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import siteConfig from "@/config/site";
import { useCart } from "@/lib/cart-store";
import type { Category, Collection } from "@/lib/types";
import { SearchOverlay } from "./search-overlay";

export function SiteHeader({
  categories,
  collections,
}: {
  categories: Category[];
  collections: Collection[];
}) {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { cart, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled || mega
            ? "bg-porcelain/92 backdrop-blur-xl hairline-b"
            : "bg-transparent"
        }`}
        onMouseLeave={() => setMega(false)}
      >
        {/* ticker */}
        <div className="h-8 overflow-hidden bg-ink text-bone/70">
          <div dir="ltr" className="flex h-full w-max animate-marquee items-center">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center">
                {siteConfig.ticker.map((item) => (
                  <span
                    key={`${dup}-${item}`}
                    className="mx-8 flex items-center gap-8 whitespace-nowrap text-[11px] tracking-[0.06em]"
                  >
                    <span className="text-bronze-2">◆</span>
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-[1680px] px-4 md:px-10">
          <div className="grid h-16 grid-cols-[1fr_auto_1fr] items-center md:h-20">
            {/* start (right) */}
            <div className="flex items-center gap-7">
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="منو"
                className="cursor-pointer text-ink transition-opacity hover:opacity-50 lg:hidden"
              >
                <svg width="22" height="10" viewBox="0 0 22 10" fill="none" aria-hidden>
                  <path d="M0 1h22M0 9h22" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </button>

              <nav className="hidden items-center gap-7 lg:flex">
                {siteConfig.navLinks.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    onMouseEnter={() => setMega(Boolean(item.mega))}
                    onClick={() => setMega(false)}
                    className={`link-line text-[13.5px] tracking-[0.02em] transition-colors hover:text-bronze ${
                      pathname.startsWith(item.href) ? "text-bronze" : "text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* center wordmark & Shima logo */}
            <Link
              to="/"
              onClick={() => setMega(false)}
              className="group flex flex-col items-center leading-none"
              aria-label={siteConfig.name}
            >
              <img
                src={siteConfig.logoUrl}
                alt="لوگوی بوتیک شیما"
                className="h-9 w-auto object-contain transition-transform duration-500 group-hover:scale-[1.04] md:h-11"
              />
              <span className="eyebrow mt-1 text-[8px] text-ink/45">
                {siteConfig.brandLatin}
              </span>
            </Link>

            {/* end (left) */}
            <div className="flex items-center justify-end gap-5 md:gap-7">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="جست‌وجو"
                className="cursor-pointer text-ink transition-opacity hover:opacity-50"
              >
                <svg width="17" height="17" viewBox="0 0 17 17" fill="none" aria-hidden>
                  <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M11.5 11.5 16 16" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </button>

              <Link
                to="/checkout"
                className="hidden text-[13.5px] text-ink transition-colors hover:text-bronze lg:block"
              >
                سفارشِ من
              </Link>

              <button
                type="button"
                onClick={openCart}
                className="relative cursor-pointer text-ink transition-opacity hover:opacity-50"
                aria-label="سبد خرید"
              >
                <svg width="19" height="19" viewBox="0 0 19 19" fill="none" aria-hidden>
                  <path
                    d="M1.6 5.4h15.8l-1.3 11.2H2.9L1.6 5.4Z"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M6.3 5.4V4.2a3.2 3.2 0 0 1 6.4 0v1.2"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </svg>
                {cart.count > 0 ? (
                  <span className="absolute -end-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-bronze px-1 text-[9px] font-medium text-porcelain">
                    {new Intl.NumberFormat("fa-IR").format(cart.count)}
                  </span>
                ) : null}
              </button>
            </div>
          </div>
        </div>

        {/* mega panel */}
        <div
          className={`hidden overflow-hidden border-b border-ink/10 bg-porcelain/98 backdrop-blur-xl transition-[max-height,opacity] duration-500 lg:block ${
            mega ? "max-h-[520px] opacity-100" : "pointer-events-none max-h-0 opacity-0"
          }`}
          onMouseLeave={() => setMega(false)}
        >
          <div className="mx-auto grid max-w-[1680px] gap-10 px-10 py-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="eyebrow mb-5 text-ink/40">دسته‌بندی‌ها</p>
              <ul className="grid grid-cols-2 gap-x-10 gap-y-3">
                {categories.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      to={`/shop?category=${cat.slug}`}
                      onClick={() => setMega(false)}
                      className="group flex items-baseline justify-between gap-3 py-1.5"
                    >
                      <span className="text-[14px] text-ink transition-colors group-hover:text-bronze">
                        {cat.title}
                      </span>
                      <span className="eyebrow text-[9px] text-ink/30">
                        {cat.titleLatin}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex gap-6">
                <Link
                  to="/shop"
                  onClick={() => setMega(false)}
                  className="link-line text-[13px] text-bronze"
                >
                  مشاهدهٔ همهٔ محصولات
                </Link>
                <Link
                  to="/collections"
                  onClick={() => setMega(false)}
                  className="link-line text-[13px] text-ink/60"
                >
                  کالکشن‌ها
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-5">
              {collections.slice(0, 2).map((col) => (
                <Link
                  key={col.slug}
                  to={`/collections/${col.slug}`}
                  onClick={() => setMega(false)}
                  className="group block"
                >
                  <div className="img-fade relative aspect-[4/5] overflow-hidden bg-bone-2">
                    <img
                      src={col.image}
                      alt={col.title}
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                    />
                  </div>
                  <p className="mt-3 text-[14px] text-ink">{col.title}</p>
                  <p className="eyebrow mt-1 text-[9px] text-ink/40">{col.season}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      {menuOpen ? (
        <div className="fixed inset-0 z-[70] flex flex-col bg-porcelain">
          <div className="flex h-16 items-center justify-between px-4">
            <img
              src={siteConfig.logoUrl}
              alt={siteConfig.name}
              className="h-9 w-auto object-contain"
            />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="بستن"
              className="cursor-pointer text-ink"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
                <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-4 pb-10">
            <ul className="mt-4 space-y-1">
              {siteConfig.navLinks.map((item) => (
                <li key={item.href} className="hairline-b">
                  <Link
                    to={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-4 text-[22px] font-light text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="eyebrow mt-9 mb-4 text-ink/40">دسته‌بندی‌ها</p>
            <ul className="grid grid-cols-2 gap-y-3">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/shop?category=${cat.slug}`}
                    onClick={() => setMenuOpen(false)}
                    className="text-[14px] text-ink/70"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10 space-y-2 hairline-t pt-6 text-[13px] leading-7 text-ink/60">
              <p>{siteConfig.address}</p>
              <p dir="ltr" className="text-left">
                <a href={siteConfig.phoneHref} className="hover:text-bronze">
                  {siteConfig.phoneRaw}
                </a>
              </p>
              <div className="flex items-center gap-4 pt-2 text-[12px]">
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-bronze"
                >
                  {siteConfig.instagramHandle}
                </a>
                <span className="text-ink/25">·</span>
                <a
                  href={siteConfig.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-bronze"
                >
                  {siteConfig.telegramHandle}
                </a>
              </div>
            </div>
          </nav>
        </div>
      ) : null}

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
