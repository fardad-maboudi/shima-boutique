import { Link, useParams } from "react-router-dom";
import { ProductCard } from "@/components/product-card";
import { ProductView } from "@/components/product-view";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { faDigits } from "@/lib/format";
import { getCategories, getCollections, getProduct, getRelated } from "@/lib/store";
import NotFoundPage from "./NotFound";

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProduct(slug) : null;
  if (!product) return <NotFoundPage />;

  const related = getRelated(product, 4);
  const categories = getCategories();
  const collections = getCollections();

  const category = categories.find((c) => c.slug === product.categorySlug);
  const collection = collections.find((c) => c.slug === product.collectionSlug);

  return (
    <>
      {/* breadcrumb */}
      <nav className="mx-auto max-w-[1680px] px-4 pt-6 md:px-10">
        <ol className="flex flex-wrap items-center gap-2 text-[11.5px] text-ink/45">
          <li>
            <Link to="/" className="transition-colors hover:text-bronze">
              خانه
            </Link>
          </li>
          <li className="text-ink/25">/</li>
          <li>
            <Link to="/shop" className="transition-colors hover:text-bronze">
              فروشگاه
            </Link>
          </li>
          {category ? (
            <>
              <li className="text-ink/25">/</li>
              <li>
                <Link
                  to={`/shop?category=${category.slug}`}
                  className="transition-colors hover:text-bronze"
                >
                  {category.title}
                </Link>
              </li>
            </>
          ) : null}
          <li className="text-ink/25">/</li>
          <li className="text-ink">{product.name}</li>
        </ol>
      </nav>

      <section className="mx-auto max-w-[1680px] px-4 py-10 md:px-10 md:py-16">
        <ProductView key={product.slug} product={product} />
      </section>

      {collection ? (
        <section className="hairline-t overflow-x-clip border-ink/10 bg-bone-2">
          <div className="mx-auto grid max-w-[1680px] items-center gap-8 px-4 py-14 md:grid-cols-[1fr_1.4fr] md:px-10 md:py-20">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="eyebrow text-bronze">Collection</span>
                <span className="h-px w-8 bg-ink/20" />
                <span className="eyebrow text-ink/40">{collection.season}</span>
              </div>
              <h2 className="mt-5 text-[26px] font-extralight text-ink md:text-[34px]">
                از کالکشنِ {collection.title}
              </h2>
              <p className="mt-5 max-w-lg text-[13.5px] leading-8 text-ink/60">
                {collection.description}
              </p>
              <Link
                to={`/collections/${collection.slug}`}
                className="link-line mt-7 inline-block text-[13px] text-bronze"
              >
                مشاهدهٔ کالکشن
              </Link>
            </Reveal>
            <Reveal delay={120} className="grid grid-cols-2 gap-4 md:gap-5">
              {[collection.image, collection.image2 ?? collection.image].map((src, i) => (
                <img
                  key={`${src}-${i}`}
                  src={src}
                  alt={collection.title}
                  loading="lazy"
                  className={`img-fade aspect-[4/5] w-full object-cover ${
                    i === 1 ? "mt-6 md:mt-10" : ""
                  }`}
                />
              ))}
            </Reveal>
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-[1680px] px-4 py-20 md:px-10 md:py-28">
        <Reveal>
          <SectionHead
            index={faDigits(2)}
            eyebrow="Also Consider"
            title="در کنارِ این قطعه"
            latin="Styled With"
            href="/shop"
            hrefLabel="همهٔ محصولات"
          />
        </Reveal>
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 md:gap-x-6">
          {related.map((item, i) => (
            <Reveal as="li" key={item.slug} delay={i * 90}>
              <ProductCard product={item} index={i + 1} />
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
