import { Link } from "react-router-dom";
import { Reveal } from "@/components/reveal";
import { getCollections } from "@/lib/store";

export default function CollectionsPage() {
  const collections = getCollections();

  return (
    <>
      <section className="hairline-b border-ink/10">
        <div className="mx-auto max-w-[1680px] px-4 py-14 md:px-10 md:py-20">
          <div className="flex items-center gap-4">
            <span className="eyebrow text-bronze">Collections</span>
            <span className="h-px w-10 bg-ink/25" />
            <span className="eyebrow text-ink/40">Four Stories</span>
          </div>
          <h1 className="mt-5 text-[34px] font-extralight leading-[1.2] text-ink md:text-[54px]">
            کالکشن‌های شیما
          </h1>
          <p className="mt-5 max-w-xl text-[14px] leading-8 text-ink/60">
            هر کالکشنْ یک روایت است؛ یک لحظه از سال، یک نورِ خاص و یک خانوادهٔ رنگی. مجموعه‌های
            بوتیک شیما با دقت و در شمارِ محدود انتخاب می‌شوند.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1680px] space-y-20 px-4 py-16 md:space-y-32 md:px-10 md:py-24">
        {collections.map((collection, i) => (
          <Reveal key={collection.slug}>
            <article
              className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="grid grid-cols-[1.4fr_1fr] gap-4">
                <Link
                  to={`/collections/${collection.slug}`}
                  className="img-fade group relative aspect-[4/5] overflow-hidden bg-bone-2"
                >
                  <img
                    src={collection.image}
                    alt={collection.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
                  />
                </Link>
                <div className="space-y-4">
                  <img
                    src={collection.image2 ?? collection.image}
                    alt={collection.title}
                    loading="lazy"
                    className="img-fade aspect-[4/5] w-full object-cover"
                  />
                  <div className="flex flex-col justify-center border border-ink/12 p-5">
                    <p className="eyebrow text-ink/35">{collection.titleLatin}</p>
                    <p className="mt-3 text-[13px] leading-7 text-ink/55">{collection.season}</p>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-4">
                  <span className="eyebrow text-bronze">
                    {new Intl.NumberFormat("fa-IR", { minimumIntegerDigits: 2 }).format(i + 1)}
                  </span>
                  <span className="h-px w-8 bg-ink/20" />
                  <span className="eyebrow text-ink/40">{collection.season}</span>
                </div>
                <h2 className="mt-5 text-[30px] font-extralight leading-[1.25] text-ink md:text-[42px]">
                  {collection.title}
                </h2>
                <p className="mt-5 max-w-lg text-[14px] leading-9 text-ink/60">
                  {collection.description}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    to={`/collections/${collection.slug}`}
                    className="bg-ink px-7 py-3.5 text-[13px] text-bone transition-colors hover:bg-bronze"
                  >
                    مشاهدهٔ کالکشن
                  </Link>
                  <Link
                    to={`/shop?collection=${collection.slug}`}
                    className="border border-ink/20 px-7 py-3.5 text-[13px] text-ink transition-colors hover:border-bronze hover:text-bronze"
                  >
                    خرید از این کالکشن
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>
    </>
  );
}
