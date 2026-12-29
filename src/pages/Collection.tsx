import { Link, useParams } from "react-router-dom";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { faDigits } from "@/lib/format";
import { getCollections, getShopProducts } from "@/lib/store";
import NotFoundPage from "./NotFound";

export default function CollectionPage() {
  const { slug } = useParams<{ slug: string }>();
  const collections = getCollections();
  const collection = collections.find((c) => c.slug === slug);
  if (!collection) return <NotFoundPage />;

  const products = getShopProducts({ collection: slug });
  const others = collections.filter((c) => c.slug !== slug);

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div className="relative h-[64svh] min-h-[420px] w-full overflow-hidden">
          <img
            src={collection.image}
            alt={collection.title}
            className="absolute inset-0 h-full w-full object-cover animate-slow-zoom"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to top, rgba(22,19,15,0.72), rgba(22,19,15,0.15) 50%, rgba(22,19,15,0.28))",
            }}
          />
          <div className="relative mx-auto flex h-full max-w-[1680px] flex-col justify-end px-4 pb-8 text-bone md:px-10 md:pb-12">
            <div className="flex items-center gap-4">
              <span className="eyebrow text-bronze-2/80">{collection.season}</span>
              <span className="h-px w-10 bg-bone/40" />
              <span className="eyebrow text-bone/60">{faDigits(products.length)} قطعه</span>
            </div>
            <h1 className="mt-5 text-[38px] font-extralight leading-[1.15] md:text-[68px]">
              {collection.title}
            </h1>
            <p className="mt-4 max-w-xl text-[14px] leading-8 text-bone/70 md:text-[15px]">
              {collection.description}
            </p>
          </div>
        </div>
      </section>

      <section className="hairline-b border-ink/10">
        <div className="no-scrollbar mx-auto flex max-w-[1680px] items-center gap-2 overflow-x-auto px-4 py-4 md:px-10">
          <span className="eyebrow shrink-0 text-ink/35">Elsewhere</span>
          {others.map((c) => (
            <Link
              key={c.slug}
              to={`/collections/${c.slug}`}
              className="shrink-0 whitespace-nowrap px-3 py-1.5 text-[12.5px] text-ink/60 transition-colors hover:bg-ink/5 hover:text-ink"
            >
              {c.title}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1680px] px-4 py-16 md:px-10 md:py-24">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {products.map((product, i) => (
            <Reveal as="li" key={product.slug} delay={(i % 4) * 80}>
              <ProductCard product={product} index={i + 1} tall={i % 4 === 0} />
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
