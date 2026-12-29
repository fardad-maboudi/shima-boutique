import { Link } from "react-router-dom";
import { CategoryIndex } from "@/components/category-index";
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

const MATERIALS = [
  "پشمِ مرینوس",
  "ابریشمِ طبیعیِ گیلان",
  "کالکشنِ منتخبِ ترک",
  "کشمیرِ لطیف",
  "پنبهٔ کامبیا",
  "مخملِ ابریشمی",
];

const SERVICES = [
  {
    index: "۰۱",
    title: "انتخابِ دست‌چین",
    text: "گردآوریِ فصلیِ پوشاک ترک و مدل‌های خاص با تمرکز بر دوخت و پارچهٔ ممتاز.",
  },
  {
    index: "۰۲",
    title: "تضمینِ تعویض",
    text: "۷ روز مهلتِ تعویض یا مرجوعی با تگِ اصلی و بسته‌بندیِ کاملِ شیما.",
  },
  {
    index: "۰۳",
    title: "مشاورهٔ حضوری و آنلاین",
    text: "راهنماییِ سایز و ست‌کردن در بوتیکِ لاهیجان یا از طریقِ تماس و تلگرام.",
  },
];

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
    src: "https://images.pexels.com/photos/41378475/pexels-photo-41378475.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=700&h=1000",
    caption: "پالتوی مردانهٔ مَرد",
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
      <section className="relative isolate overflow-hidden">
        <div className="relative h-[86svh] min-h-[560px] w-full overflow-hidden">
          <img
            src="https://images.pexels.com/photos/20578707/pexels-photo-20578707.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1800&h=1200"
            alt="کالکشنِ زمستانیِ بوتیک شیما"
            className="absolute inset-0 h-full w-full object-cover animate-slow-zoom"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to top, rgba(22,19,15,0.72) 0%, rgba(22,19,15,0.18) 42%, rgba(22,19,15,0.32) 100%)",
            }}
          />

          <div className="relative mx-auto flex h-full max-w-[1680px] flex-col justify-end px-4 pb-7 md:px-10 md:pb-10">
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

            <div className="mt-10 flex items-end justify-between gap-6 border-t border-bone/20 pt-5 text-bone/55">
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
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────── material marquee */}
      <section className="hairline-t overflow-hidden border-ink/10 py-6 md:py-8">
        <div dir="ltr" className="flex w-max animate-marquee items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              {MATERIALS.map((item) => (
                <span key={`${dup}-${item}`} className="flex items-center">
                  <span className="px-7 text-[19px] font-extralight tracking-[0.02em] text-ink/70 md:px-10 md:text-[26px]">
                    {item}
                  </span>
                  <span className="text-bronze">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ───────────────────────────────────── brand statement */}
      <section className="mx-auto max-w-[1680px] overflow-x-clip px-4 py-20 md:px-10 md:py-32">
        <Reveal className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <div className="flex items-center gap-4">
              <span className="eyebrow text-bronze">۰۱</span>
              <span className="h-px w-10 bg-ink/25" />
              <span className="eyebrow text-ink/40">Manifesto</span>
            </div>
            <h2 className="mt-5 text-[26px] font-extralight leading-[1.5] text-ink md:text-[34px]">
              انتخابِ درست،
              <br />
              آرامشِ هر روز است
            </h2>
          </div>
          <div className="text-[15px] font-light leading-9 text-ink/70 md:text-[16px] md:leading-10">
            <p>
              بوتیک شیما با عشق به جزئیات و کیفیت ساخته شده است؛ از انتخابِ مستقیمِ پوشاکِ
              برگزیدهٔ ترک تا چیدمانِ کالکشن‌هایی که تن‌خور، بافت و دوامِ آن‌ها پیش از رسیدن
              به قفسه آزموده می‌شود.
            </p>
            <p className="mt-6">
              ما به جای انبوهِ مدل‌های تکراری، قطعاتِ محدود و اصیل را گرد هم می‌آوریم —
              لباس‌هایی که سال‌ها بعد هم به همان اندازهٔ روزِ اول زیبا و پوشیدنی بمانند.
            </p>
            <Link to="/about" className="link-line mt-8 inline-block text-[13px] text-bronze">
              روایتِ کاملِ بوتیک شیما
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ───────────────────────────────────── featured products */}
      <section id="featured" className="mx-auto max-w-[1680px] overflow-x-clip px-4 md:px-10">
        <Reveal>
          <SectionHead
            index="۰۲"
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
                <span className="eyebrow text-bronze-2/80">۰۳</span>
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
            index="۰۴"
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

      {/* ───────────────────────────────────── categories index */}
      <section className="hairline-t border-ink/10">
        <div className="mx-auto grid max-w-[1680px] gap-12 px-4 py-24 md:px-10 md:py-32 lg:grid-cols-[1fr_1.25fr] lg:gap-24">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="eyebrow text-bronze">۰۵</span>
              <span className="h-px w-10 bg-ink/25" />
              <span className="eyebrow text-ink/40">Index</span>
            </div>
            <h2 className="mt-5 text-[30px] font-extralight leading-[1.3] md:text-[40px]">
              فهرستِ
              <br />
              دسته‌بندی‌ها
            </h2>
            <p className="mt-6 max-w-md text-[14px] leading-8 text-ink/60">
              از پالتوی بیرونی تا کیف و شالِ تکمیل‌کننده — هفت خانوادهٔ محصول در بوتیک شیما،
              دست‌چین‌شده برای استایلِ ماندگار.
            </p>
            <div className="mt-10 space-y-5">
              {SERVICES.map((service) => (
                <div key={service.index} className="flex gap-5">
                  <span className="shrink-0 text-[11px] tracking-[0.2em] text-bronze">
                    {service.index}
                  </span>
                  <div>
                    <p className="text-[14.5px] text-ink">{service.title}</p>
                    <p className="mt-1 text-[12.5px] leading-7 text-ink/50">{service.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <CategoryIndex categories={categories} />
          </Reveal>
        </div>
      </section>

      {/* ───────────────────────────────────── lookbook */}
      <section className="overflow-x-clip bg-bone-2 py-24 md:py-32">
        <div className="mx-auto max-w-[1680px] px-4 md:px-10">
          <Reveal>
            <SectionHead
              index="۰۶"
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
            index="۰۷"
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
              index="۰۸"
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

      {/* ───────────────────────────────────── visit boutique cta */}
      <section className="relative isolate overflow-hidden">
        <div className="relative min-h-[440px] w-full md:min-h-[540px]">
          <img
            src="https://images.pexels.com/photos/41355088/pexels-photo-41355088.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=1000"
            alt="بوتیک شیما در لاهیجان"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-ink/55" />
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
