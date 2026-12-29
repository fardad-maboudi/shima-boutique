import { Link } from "react-router-dom";
import { BoutiquePromise } from "@/components/boutique-promise";
import { HeroCarousel, type HeroSlide } from "@/components/hero-carousel";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import siteConfig from "@/config/site";
import { faDigits } from "@/lib/format";
import {
  getCategories,
  getCollections,
  getFeaturedProducts,
  getJournalPosts,
  getNewArrivals,
} from "@/lib/store";

const HERO_SLIDES: readonly HeroSlide[] = [
  {
    src: "https://images.pexels.com/photos/20578707/pexels-photo-20578707.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1800&h=1200",
    alt: "پالتوی پشمیِ بلندِ بوتیک شیما در کالکشنِ زمستان",
    objectPosition: "50% 45%",
  },
  {
    src: "https://images.pexels.com/photos/7682074/pexels-photo-7682074.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1800&h=1200",
    alt: "جزئیاتِ یقه و دوختِ ترنچِ عاجیِ بوتیک شیما",
    objectPosition: "50% 35%",
  },
  {
    src: "https://images.pexels.com/photos/20578709/pexels-photo-20578709.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1800&h=1200",
    alt: "نمای جانبیِ پالتوی پشمیِ شیما در رنگِ شنی",
    objectPosition: "50% 38%",
  },
  {
    src: "https://images.pexels.com/photos/12349052/pexels-photo-12349052.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1800&h=1200",
    alt: "ترنچ‌کتِ کلاسیکِ کرم از کالکشنِ پاییز و زمستانِ شیما",
    objectPosition: "50% 25%",
  },
];

const EDITORIAL_EDITS = [
  {
    slug: "/collections/noir-hiver",
    brand: "Noir Hiver",
    title: "نْوار اِویِر",
    offer: "تا ۱۵٪ تخفیفِ کالکشنِ زمستان",
    season: "Winter 1404",
    image:
      "https://images.pexels.com/photos/29977336/pexels-photo-29977336.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=1050",
  },
  {
    slug: "/collections/silk-dune",
    brand: "Silk & Dune",
    title: "تپهٔ ابریشم",
    offer: "منتخبِ پاییز · ابریشم و پشمِ ترک",
    season: "Autumn 1404",
    image:
      "https://images.pexels.com/photos/34239221/pexels-photo-34239221.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=1050",
  },
  {
    slug: "/collections/atelier-capsule",
    brand: "Shima Capsule",
    title: "کَپسولِ شیما",
    offer: "۱۲ قطعهٔ همیشه‌سبزِ کمدِ شما",
    season: "Evergreen",
    image:
      "https://images.pexels.com/photos/36178530/pexels-photo-36178530.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=1050",
  },
  {
    slug: "/collections/leather-and-step",
    brand: "Leather & Step",
    title: "چرم و گام",
    offer: "بوت و کیفِ زنانه · ارسالِ رایگان",
    season: "Footwear & Bags",
    image:
      "https://images.pexels.com/photos/27256471/pexels-photo-27256471.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=1050",
  },
];

const CURATED_BRANDS = [
  {
    name: "İpekyol",
    nameFa: "ایپک‌یول · دوختِ استانبول",
    href: "/shop?category=tailoring",
    image:
      "https://images.pexels.com/photos/30721037/pexels-photo-30721037.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=500",
    objectPosition: "50% 25%",
  },
  {
    name: "Vakko",
    nameFa: "واکو · ابریشم و پشم",
    href: "/collections/silk-dune",
    image:
      "https://images.pexels.com/photos/28452456/pexels-photo-28452456.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=500",
    objectPosition: "50% 35%",
  },
  {
    name: "Machka",
    nameFa: "ماچکا · مینیمالِ شب",
    href: "/collections/noir-hiver",
    image:
      "https://images.pexels.com/photos/36617116/pexels-photo-36617116.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=500",
    objectPosition: "50% 30%",
  },
  {
    name: "Nocturne",
    nameFa: "نوکتورْن · استایلِ معاصر",
    href: "/shop?category=dresses",
    image:
      "https://images.pexels.com/photos/29977336/pexels-photo-29977336.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=500",
    objectPosition: "50% 22%",
  },
  {
    name: "Network",
    nameFa: "نِت‌ورک · پالتو و ترنچ",
    href: "/shop?category=outerwear",
    image:
      "https://images.pexels.com/photos/36178530/pexels-photo-36178530.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=500",
    objectPosition: "50% 20%",
  },
  {
    name: "Koton",
    nameFa: "کوتون · منتخبِ فصلی",
    href: "/shop?category=knitwear",
    image:
      "https://images.pexels.com/photos/31132019/pexels-photo-31132019.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=500",
    objectPosition: "50% 25%",
  },
  {
    name: "Beymen Club",
    nameFa: "بیمن کلاب · کَپسولِ روزمره",
    href: "/shop?category=bottoms",
    image:
      "https://images.pexels.com/photos/37512797/pexels-photo-37512797.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=500",
    objectPosition: "50% 30%",
  },
  {
    name: "Yargıcı",
    nameFa: "یارگیجی · کیف و اکسسوری",
    href: "/shop?category=leather-goods",
    image:
      "https://images.pexels.com/photos/27227257/pexels-photo-27227257.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=500",
    objectPosition: "50% 50%",
  },
  {
    name: "Derimod",
    nameFa: "دریمُد · چرم و بوتِ طبیعی",
    href: "/shop?category=footwear",
    image:
      "https://images.pexels.com/photos/26856061/pexels-photo-26856061.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=500",
    objectPosition: "50% 55%",
  },
] as const;

const STATS = [
  { value: "۲۴+", label: "هزار دنبال‌کننده در اینستاگرام" },
  { value: "۱۰۰٪", label: "الیاف و کیفیتِ منتخب" },
  { value: "۲۲", label: "قطعه در کالکشنِ فصل" },
  { value: "لاهیجان", label: "شیشه‌گران، روبه‌روی نیما" },
];

const LOOKBOOK = [
  {
    src: "https://images.pexels.com/photos/29977336/pexels-photo-29977336.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=700&h=1000",
    caption: "پیراهنِ مجلسیِ نِگار",
    latin: "Look 01",
  },
  {
    src: "https://images.pexels.com/photos/20578707/pexels-photo-20578707.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=700&h=1000",
    caption: "پالتوی بلندِ شیما",
    latin: "Look 02",
  },
  {
    src: "https://images.pexels.com/photos/36617116/pexels-photo-36617116.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=700&h=1000",
    caption: "پیراهنِ ابریشمِ لَیل",
    latin: "Look 03",
  },
  {
    src: "https://images.pexels.com/photos/37512797/pexels-photo-37512797.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=700&h=1000",
    caption: "کتِ مخملیِ مَهتاب",
    latin: "Look 04",
  },
  {
    src: "https://images.pexels.com/photos/27256471/pexels-photo-27256471.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=700&h=1000",
    caption: "نیم‌بوتِ چرمِ پریسا",
    latin: "Look 05",
  },
  {
    src: "https://images.pexels.com/photos/34239221/pexels-photo-34239221.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=700&h=1000",
    caption: "ترنچِ سَحَر",
    latin: "Look 06",
  },
];

export default function HomePage() {
  const featured = getFeaturedProducts(8);
  const categories = getCategories();
  const collections = getCollections();
  const posts = getJournalPosts();
  const arrivals = getNewArrivals(4);

  return (
    <>
      {/* ───────────────────────────────────────────── hero */}
      <HeroCarousel
        slides={HERO_SLIDES}
        footer={
          <div className="mt-4 flex items-end justify-between gap-6 border-t border-bone/20 pt-5 text-bone/55">
            <div className="hidden items-center gap-3 md:flex">
              <span className="text-[10px] tracking-[0.3em]">اسکرول</span>
              <span className="h-8 w-px bg-bone/35" />
            </div>
            <div className="grid flex-1 grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="text-[19px] font-light text-bone md:text-[22px]">{stat.value}</p>
                  <p className="mt-0.5 text-[11px] text-bone/55">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        }
      >
        <div className="max-w-3xl text-bone">
          <div className="flex items-center gap-4">
            <span className="h-px w-12 bg-bone/50" />
            <span className="eyebrow text-bone/75">Boutique Shima · Winter 1404</span>
          </div>
          <h1 className="mt-6 text-[40px] font-extralight leading-[1.12] tracking-[-0.01em] md:text-[76px]">
            وقارِ استایل،
            <br />
            در انتخابِ شیما
          </h1>
          <p className="mt-6 max-w-md text-[14px] leading-8 text-bone/75 md:text-[15px] md:leading-9">
            کالکشنِ پاییز و زمستانِ بوتیک شیما؛ مجموعه‌ای دست‌چین از پوشاکِ ترک، پالتوهای پشمی
            و ابریشم‌های لطیف در لاهیجان، خیابان شیشه‌گران.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/collections/noir-hiver"
              className="bg-bone px-7 py-3.5 text-[13px] text-ink transition-colors duration-500 hover:bg-bronze hover:text-bone"
            >
              مشاهدهٔ کالکشن
            </Link>
            <Link
              to="/shop"
              className="border border-bone/40 px-7 py-3.5 text-[13px] text-bone backdrop-blur-sm transition-colors duration-500 hover:border-bone"
            >
              گشتن در فروشگاه
            </Link>
          </div>
        </div>
      </HeroCarousel>

      {/* ───────────────────────────────────── women category strip */}
      <section className="mx-auto max-w-[1680px] px-4 pt-12 pb-6 md:px-10 md:pt-16 md:pb-8">
        <Reveal>
          <div className="no-scrollbar flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 lg:grid lg:grid-cols-8 lg:gap-4 lg:overflow-visible lg:pb-0">
            {categories.map((category) => (
              <Link
                key={category.slug}
                to={`/shop?category=${category.slug}`}
                className="group w-[124px] shrink-0 snap-start sm:w-[144px] lg:w-auto"
              >
                <div className="img-fade relative aspect-square overflow-hidden border border-ink/10 bg-porcelain">
                  {category.image ? (
                    <img
                      src={category.image}
                      alt={category.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                    />
                  ) : null}
                </div>
                <p className="mt-3 text-center text-[12.5px] font-light text-ink transition-colors group-hover:text-bronze md:text-[13px]">
                  {category.title}
                </p>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ───────────────────────────────────── editorial brand banners */}
      <section className="mx-auto max-w-[1680px] px-4 pt-2 pb-16 md:px-10 md:pt-4 md:pb-24">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
          {EDITORIAL_EDITS.map((edit, i) => (
            <Reveal key={edit.slug} delay={i * 90}>
              <Link
                to={edit.slug}
                className="group relative block aspect-[4/4.3] overflow-hidden border border-ink/12 bg-ink-2"
              >
                <img
                  src={edit.image}
                  alt={edit.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1300ms] ease-out group-hover:scale-[1.06]"
                />
                <div
                  className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-90"
                  style={{
                    backgroundImage:
                      "linear-gradient(to top, rgba(22,19,15,0.82) 0%, rgba(22,19,15,0.28) 50%, rgba(22,19,15,0.1) 100%)",
                  }}
                />
                <span className="eyebrow absolute start-4 top-4 text-[9px] text-bone/75">
                  {edit.season}
                </span>
                <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-5 pb-7 text-center text-bone">
                  <p className="font-display text-[28px] font-light tracking-[0.14em] uppercase leading-none text-bone transition-transform duration-500 group-hover:-translate-y-0.5 md:text-[32px]">
                    {edit.brand}
                  </p>
                  <p className="mt-2.5 text-[12px] font-light tracking-[0.04em] text-bronze-2">
                    {edit.offer}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────────────────────────────── featured products */}
      <section id="featured" className="mx-auto max-w-[1680px] overflow-x-clip px-4 md:px-10">
        <Reveal>
          <SectionHead
            index="۰۱"
            eyebrow="New Season"
            title="قطعه‌های برگزیدهٔ فصل"
            latin="Selected Pieces — Winter 1404"
            description={
              <>
                هشت قطعه که خطِ کالکشنِ شیما را تعریف می‌کنند: پالتوهای بلند، کت‌های ساختارمند
                و ابریشم‌هایی که در هر حضور می‌درخشند.
              </>
            }
            href="/shop"
            hrefLabel="همهٔ محصولات"
          />
        </Reveal>

        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 md:mt-16 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {featured.map((product, i) => (
            <Reveal
              as="li"
              key={product.slug}
              delay={(i % 4) * 90}
              className={i % 2 === 1 ? "lg:mt-16" : ""}
            >
              <ProductCard product={product} index={i + 1} tall={i % 4 === 0} />
            </Reveal>
          ))}
        </ul>
      </section>

      {/* ───────────────────────────────────── editorial dark */}
      <section className="mt-24 overflow-x-clip bg-ink text-bone md:mt-32">
        <div className="mx-auto max-w-[1680px] px-4 py-20 md:px-10 md:py-28">
          <Reveal className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="relative">
              <div className="img-fade relative aspect-[4/5] overflow-hidden bg-ink-2">
                <img
                  src="https://images.pexels.com/photos/36178530/pexels-photo-36178530.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=1500"
                  alt="کالکشنِ بوتیک شیما"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 start-3 bg-ink px-6 py-5 text-center md:-bottom-5 md:-start-8">
                <p className="eyebrow text-bronze-2/80">Turkish Selection</p>
                <p className="mt-2 text-[15px] text-bone/80">لاهیجان · شیشه‌گران</p>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-4">
                <span className="eyebrow text-bronze-2/80">۰۲</span>
                <span className="h-px w-10 bg-bone/30" />
                <span className="eyebrow text-bone/40">The Boutique</span>
              </div>
              <h2 className="mt-5 text-[30px] font-extralight leading-[1.3] md:text-[44px]">
                پوشاکِ منتخبِ ترک،
                <br />
                با سلیقهٔ یک بوتیکِ شخصی
              </h2>
              <p className="mt-6 max-w-xl text-[15px] font-light leading-9 text-bone/60">
                در {siteConfig.fullName} هر قطعه با دقت از برندها و کارگاه‌های معتبرِ ترکیه
                انتخاب می‌شود تا از نظرِ کیفیتِ پارچه، دوختِ آستر و ایستاییِ شانه کاملاً
                متمایز باشد.
              </p>

              <dl className="mt-10 grid grid-cols-2 gap-y-8 border-t border-bone/15 pt-8 md:grid-cols-4">
                {STATS.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-[26px] font-extralight text-bone md:text-[32px]">
                      {stat.value}
                    </dt>
                    <dd className="mt-1 text-[11.5px] text-bone/45">{stat.label}</dd>
                  </div>
                ))}
              </dl>

              <Link
                to="/journal/lahijan-boutique-story"
                className="group mt-10 inline-flex items-center gap-3 border-b border-bone/30 pb-1.5 text-[13px] text-bone transition-colors hover:border-bronze-2 hover:text-bronze-2"
              >
                روایتِ بوتیکِ شیما در لاهیجان
                <span className="transition-transform duration-500 group-hover:-translate-x-1">←</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────────────────────────────── collections */}
      <section className="mx-auto max-w-[1680px] overflow-x-clip px-4 py-24 md:px-10 md:py-32">
        <Reveal>
          <SectionHead
            index="۰۳"
            eyebrow="Collections"
            title="کالکشن‌های شیما"
            latin="Four Stories"
            href="/collections"
            hrefLabel="همهٔ کالکشن‌ها"
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {collections.map((collection, i) => (
            <Reveal key={collection.slug} delay={i * 110}>
              <Link to={`/collections/${collection.slug}`} className="group block">
                <div className="img-fade relative aspect-[3/4] overflow-hidden bg-bone-2">
                  <img
                    src={collection.image}
                    alt={collection.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.07]"
                  />
                  <div
                    className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                    style={{
                      backgroundImage:
                        "linear-gradient(to top, rgba(22,19,15,0.55), rgba(22,19,15,0.05))",
                    }}
                  />
                  <span className="eyebrow absolute start-4 top-4 text-bone/0 mix-blend-difference transition-colors duration-500 group-hover:text-bone/70">
                    {collection.season}
                  </span>
                  <span className="absolute bottom-4 start-4 translate-y-3 text-[12px] text-bone opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {collection.titleLatin}
                  </span>
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <h3 className="text-[16px] text-ink transition-colors group-hover:text-bronze md:text-[18px]">
                    {collection.title}
                  </h3>
                  <span className="text-[11px] text-ink/40">{collection.season}</span>
                </div>
                <p className="mt-2 text-[12.5px] leading-6 text-ink/50">
                  {collection.description?.slice(0, 68)}…
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────────────────────────────── curated brands */}
      <section className="hairline-t border-ink/10">
        <div className="mx-auto max-w-[1680px] px-4 py-24 md:px-10 md:py-32">
          <Reveal>
            <SectionHead
              index="۰۴"
              eyebrow="Curated Labels"
              title="برندهای محبوب"
              latin="Selected Turkish Houses"
              description="منتخبی از خانه‌های مدِ ترک که کالکشنِ فصلیِ بوتیک شیما از میانِ دوخت، پارچه و طراحیِ آن‌ها دست‌چین می‌شود."
              href="/shop"
              hrefLabel="مشاهدهٔ همه"
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-16 md:gap-5 lg:grid-cols-3">
            {CURATED_BRANDS.map((brand, i) => (
              <Reveal key={brand.name} delay={(i % 3) * 80}>
                <Link
                  to={brand.href}
                  className="group relative block aspect-[16/8.5] overflow-hidden border border-ink/12 bg-ink-2"
                >
                  <img
                    src={brand.image}
                    alt={`${brand.name} — ${brand.nameFa}`}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: brand.objectPosition }}
                    className="h-full w-full object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.05]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(22,19,15,0.88) 0%, rgba(22,19,15,0.48) 44%, rgba(22,19,15,0.08) 100%)",
                    }}
                  />
                  <div className="absolute inset-y-0 end-0 flex w-[58%] flex-col items-end justify-end p-5 text-end md:p-6">
                    <span className="text-[11px] font-light tracking-[0.03em] text-bronze-2/90">
                      {brand.nameFa}
                    </span>
                    <p
                      dir="ltr"
                      className="mt-1.5 font-display text-[24px] font-light uppercase leading-none tracking-[0.18em] text-bone transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5 md:text-[28px]"
                    >
                      {brand.name}
                    </p>
                    <span className="mt-3 h-px w-8 bg-bone/30 transition-colors duration-500 [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-bronze-2" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────── lookbook */}
      <section className="overflow-x-clip bg-bone-2 py-24 md:py-32">
        <div className="mx-auto max-w-[1680px] px-4 md:px-10">
          <Reveal>
            <SectionHead
              index="۰۵"
              eyebrow="Lookbook"
              title="لُک‌بوکِ نْوار اِویِر"
              latin="Six Looks, One Season"
              description="شش استایلِ منتخب از کالکشنِ زمستانیِ بوتیک شیما."
            />
          </Reveal>
        </div>

        <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mt-16 md:gap-6 md:px-10">
          {LOOKBOOK.map((look) => (
            <figure
              key={look.src}
              className="group w-[240px] shrink-0 snap-start md:w-[330px]"
            >
              <div className="img-fade relative aspect-[7/10] overflow-hidden bg-bone">
                <img
                  src={look.src}
                  alt={look.caption}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale-[18%] transition-all duration-[1300ms] ease-out group-hover:scale-[1.05] group-hover:grayscale-0"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between">
                <span className="text-[13px] text-ink">{look.caption}</span>
                <span className="eyebrow text-[9px] text-ink/30">{look.latin}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ───────────────────────────────────── new arrivals */}
      <section className="mx-auto max-w-[1680px] overflow-x-clip px-4 py-24 md:px-10 md:py-32">
        <Reveal>
          <SectionHead
            index="۰۶"
            eyebrow="Just In"
            title="تازه‌رسیده‌ها"
            latin="New Arrivals"
            href="/shop?sort=newest"
            hrefLabel="مشاهدهٔ همه"
          />
        </Reveal>
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 md:mt-16 md:grid-cols-4 md:gap-x-6">
          {arrivals.map((product, i) => (
            <Reveal as="li" key={product.slug} delay={i * 90}>
              <ProductCard product={product} index={i + 1} />
            </Reveal>
          ))}
        </ul>
      </section>

      {/* ───────────────────────────────────── journal */}
      <section className="hairline-t overflow-x-clip border-ink/10">
        <div className="mx-auto max-w-[1680px] px-4 py-24 md:px-10 md:py-32">
          <Reveal>
            <SectionHead
              index="۰۷"
              eyebrow="Journal"
              title="مجلهٔ شیما"
              latin="Notes on Style & Craft"
              href="/journal"
              hrefLabel="همهٔ یادداشت‌ها"
            />
          </Reveal>
          <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-3 md:gap-7">
            {posts.slice(0, 3).map((post, i) => (
              <Reveal key={post.slug} delay={i * 110}>
                <Link to={`/journal/${post.slug}`} className="group block">
                  <div className="img-fade aspect-[4/3] overflow-hidden bg-bone-2">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="mt-5 flex items-center gap-3">
                    <span className="eyebrow text-bronze">{post.kicker}</span>
                    <span className="h-px w-6 bg-ink/20" />
                    <span className="text-[11px] text-ink/40">
                      {faDigits(post.readMinutes)} دقیقه
                    </span>
                  </div>
                  <h3 className="mt-3 text-[18px] font-light leading-8 text-ink transition-colors group-hover:text-bronze md:text-[20px]">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-7 text-ink/55">{post.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────── manifesto & guarantees */}
      <BoutiquePromise />

      {/* ───────────────────────────────────── visit boutique cta */}
      <section className="relative isolate overflow-hidden">
        <div className="relative min-h-[440px] w-full md:min-h-[540px]">
          <img
            src="/images/visit-boutique.jpg"
            alt="بوتیک شیما در لاهیجان"
            loading="lazy"
            className="absolute inset-0 h-full w-full -scale-x-100 object-cover object-[68%_20%]"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to left, rgba(22,19,15,0.82) 0%, rgba(22,19,15,0.56) 46%, rgba(22,19,15,0.22) 100%)",
            }}
          />
          <div className="relative mx-auto flex min-h-[440px] max-w-[1680px] flex-col items-start justify-center px-4 py-16 text-bone md:min-h-[540px] md:px-10">
            <Reveal>
              <span className="eyebrow text-bronze-2/80">Visit Boutique Shima</span>
              <h2 className="mt-5 max-w-2xl text-[30px] font-extralight leading-[1.3] md:text-[48px]">
                میزبانِ شما در لاهیجان،
                <br />
                خیابان شیشه‌گران
              </h2>
              <p className="mt-6 max-w-lg text-[14px] leading-9 text-bone/70 md:text-[15px]">
                {siteConfig.address} — برای پروِ حضوری، مشاورهٔ سایز و دیدنِ تازه‌ترین
                مجموعه‌های ترک، با شمارهٔ {siteConfig.phoneDisplay} تماس بگیرید یا در تلگرام با ما
                در ارتباط باشید.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  to="/about#bespoke"
                  className="bg-bone px-7 py-3.5 text-[13px] text-ink transition-colors duration-500 hover:bg-bronze hover:text-bone"
                >
                  اطلاعاتِ فروشگاه و تماس
                </Link>
                <Link
                  to="/shop"
                  className="border border-bone/40 px-7 py-3.5 text-[13px] text-bone transition-colors duration-500 hover:border-bone"
                >
                  مشاهدهٔ فروشگاه
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
