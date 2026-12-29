import { Link, useSearchParams } from "react-router-dom";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { faDigits } from "@/lib/format";
import { getCategories, getCollections, getShopProducts } from "@/lib/store";

type Search = {
  category?: string;
  collection?: string;
  audience?: string;
  sort?: string;
};

const SORTS = [
  { value: "curated", label: "چیدمانِ شیما" },
  { value: "newest", label: "تازه‌ترین" },
  { value: "price-asc", label: "ارزان‌ترین" },
  { value: "price-desc", label: "گران‌ترین" },
];

const AUDIENCES = [
  { value: "all", label: "همه" },
  { value: "women", label: "زنانه" },
  { value: "men", label: "مردانه" },
];

function buildHref(current: Search, patch: Search): string {
  const merged: Record<string, string> = {};
  const next = { ...current, ...patch };
  Object.entries(next).forEach(([key, value]) => {
    if (value && value !== "all" && value !== "curated") merged[key] = value;
  });
  const qs = new URLSearchParams(merged).toString();
  return qs ? `/shop?${qs}` : "/shop";
}

export default function ShopPage() {
  const [searchParams] = useSearchParams();
  const current: Search = {
    category: searchParams.get("category") ?? "all",
    collection: searchParams.get("collection") ?? "all",
    audience: searchParams.get("audience") ?? "all",
    sort: searchParams.get("sort") ?? "curated",
  };

  const products = getShopProducts(current);
  const categories = getCategories();
  const collections = getCollections();
  const activeCategory = categories.find((c) => c.slug === current.category);
  const activeCollection =
    current.collection !== "all"
      ? collections.find((c) => c.slug === current.collection)
      : null;

  return (
    <>
      {/* page head */}
      <section className="hairline-b border-ink/10">
        <div className="mx-auto max-w-[1680px] px-4 py-14 md:px-10 md:py-20">
          <div className="flex items-center gap-4">
            <span className="eyebrow text-bronze">Shop</span>
            <span className="h-px w-10 bg-ink/25" />
            <span className="eyebrow text-ink/40">{faDigits(products.length)} محصول</span>
          </div>
          <h1 className="mt-5 text-[34px] font-extralight leading-[1.2] text-ink md:text-[54px]">
            {activeCategory ? activeCategory.title : "همهٔ محصولات"}
          </h1>
          <p className="mt-5 max-w-xl text-[14px] leading-8 text-ink/60">
            {activeCategory?.description ??
              "مجموعهٔ کاملِ بوتیک شیما؛ پوشاکِ منتخبِ ترک، پالتوها، کت‌ها، بافت‌های پشمی و اکسسوری با کیفیتِ تضمینی."}
          </p>
        </div>
      </section>

      {/* filter rail */}
      <section className="hairline-b sticky top-[96px] z-30 border-ink/10 bg-bone/92 backdrop-blur-xl md:top-[112px]">
        <div className="no-scrollbar mx-auto flex max-w-[1680px] items-center gap-6 overflow-x-auto px-4 py-4 md:px-10">
          <div className="flex items-center gap-2">
            <span className="eyebrow shrink-0 text-ink/35">Category</span>
            <div className="flex items-center gap-1.5">
              <FilterChip
                to={buildHref(current, { category: "all" })}
                active={current.category === "all"}
                label="همه"
              />
              {categories.map((cat) => (
                <FilterChip
                  key={cat.slug}
                  to={buildHref(current, { category: cat.slug })}
                  active={current.category === cat.slug}
                  label={cat.title}
                />
              ))}
            </div>
          </div>

          <span className="h-5 w-px shrink-0 bg-ink/15" />

          <div className="flex items-center gap-2">
            <span className="eyebrow shrink-0 text-ink/35">Line</span>
            <div className="flex items-center gap-1.5">
              {AUDIENCES.map((aud) => (
                <FilterChip
                  key={aud.value}
                  to={buildHref(current, { audience: aud.value })}
                  active={current.audience === aud.value}
                  label={aud.label}
                />
              ))}
            </div>
          </div>

          <span className="h-5 w-px shrink-0 bg-ink/15" />

          <div className="flex items-center gap-2">
            <span className="eyebrow shrink-0 text-ink/35">Sort</span>
            <div className="flex items-center gap-1.5">
              {SORTS.map((sort) => (
                <FilterChip
                  key={sort.value}
                  to={buildHref(current, { sort: sort.value })}
                  active={current.sort === sort.value}
                  label={sort.label}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1680px] px-4 py-14 md:px-10 md:py-20">
        {activeCollection ? (
          <div className="mb-12 flex flex-col gap-4 border-b border-ink/10 pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-bronze">{activeCollection.season}</p>
              <h2 className="mt-3 text-[24px] font-light text-ink md:text-[32px]">
                {activeCollection.title}
              </h2>
              <p className="mt-3 max-w-2xl text-[13.5px] leading-8 text-ink/60">
                {activeCollection.description}
              </p>
            </div>
            <Link
              to={buildHref(current, { collection: "all" })}
              className="shrink-0 text-[12.5px] text-ink/50 transition-colors hover:text-bronze"
            >
              حذفِ فیلترِ کالکشن ✕
            </Link>
          </div>
        ) : null}

        {products.length === 0 ? (
          <div className="py-24 text-center">
            <p className="eyebrow text-ink/30">No Result</p>
            <p className="mt-4 text-[16px] text-ink/60">هیچ محصولی با این فیلترها یافت نشد.</p>
            <Link to="/shop" className="link-line mt-6 inline-block text-[13px] text-bronze">
              بازنشانیِ فیلترها
            </Link>
          </div>
        ) : (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
            {products.map((product, i) => (
              <Reveal as="li" key={product.slug} delay={(i % 4) * 70}>
                <ProductCard product={product} index={i + 1} tall={i % 4 === 0} />
              </Reveal>
            ))}
          </ul>
        )}
      </section>

      <section className="hairline-t border-ink/10">
        <div className="mx-auto max-w-[1680px] px-4 py-16 md:px-10 md:py-20">
          <p className="eyebrow text-ink/35">Collections</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {collections.map((col) => (
              <Link
                key={col.slug}
                to={buildHref(current, { collection: col.slug })}
                className={`border px-5 py-2.5 text-[13px] transition-colors ${
                  current.collection === col.slug
                    ? "border-bronze text-bronze"
                    : "border-ink/15 text-ink/70 hover:border-bronze hover:text-bronze"
                }`}
              >
                {col.title} — {col.season}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function FilterChip({
  to,
  label,
  active,
}: {
  to: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      to={to}
      className={`shrink-0 whitespace-nowrap px-3 py-1.5 text-[12.5px] transition-colors ${
        active ? "bg-ink text-bone" : "text-ink/60 hover:bg-ink/5 hover:text-ink"
      }`}
    >
      {label}
    </Link>
  );
}
