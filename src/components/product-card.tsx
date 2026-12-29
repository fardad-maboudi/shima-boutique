import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "@/lib/cart-store";
import { toman } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductCard({
  product,
  index,
  tall = false,
}: {
  product: Product;
  index?: number;
  tall?: boolean;
}) {
  const { add } = useCart();
  const [hover, setHover] = useState(false);
  const [busy, setBusy] = useState(false);
  const [sizeOpen, setSizeOpen] = useState(false);

  const faIndex = index === undefined ? null : new Intl.NumberFormat("fa-IR").format(index);
  const secondary = product.images[1] ?? product.images[0];

  async function quickAdd(size: string | null) {
    setBusy(true);
    setSizeOpen(false);
    await add({
      slug: product.slug,
      size: product.sizes.length > 1 ? size : (product.sizes[0] ?? null),
      color: product.colors[0]?.name ?? null,
      quantity: 1,
    });
    setBusy(false);
  }

  return (
    <article
      className="group relative"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => {
        setHover(false);
        setSizeOpen(false);
      }}
    >
      <div className="relative overflow-hidden">
        <Link to={`/product/${product.slug}`} className="block">
          <div
            className={`img-fade relative overflow-hidden bg-bone-2 ${
              tall ? "aspect-[3/4.4]" : "aspect-[3/4]"
            }`}
          >
            <img
              src={product.images[0]}
              alt={product.name}
              loading={index !== undefined && index > 3 ? "lazy" : "eager"}
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1100ms] ease-out ${
                hover ? "scale-[1.05] opacity-0" : "scale-100 opacity-100"
              }`}
            />
            <img
              src={secondary}
              alt={product.name}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1100ms] ease-out ${
                hover ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
              }`}
            />

            {product.badge ? (
              <span className="absolute start-3 top-3 bg-porcelain/90 px-2.5 py-1 text-[10.5px] tracking-[0.05em] text-ink backdrop-blur">
                {product.badge}
              </span>
            ) : null}
            {product.compareAtPrice ? (
              <span className="absolute end-3 top-3 bg-bronze px-2.5 py-1 text-[10.5px] text-porcelain">
                تخفیف
              </span>
            ) : null}

            {faIndex ? (
              <span className="absolute end-3 bottom-3 text-[10px] tracking-[0.2em] text-porcelain/80 mix-blend-difference">
                {faIndex}
              </span>
            ) : null}
          </div>
        </Link>

        {product.sizes.length > 1 ? (
          <div
            className={`absolute inset-x-0 bottom-0 hidden items-center justify-center gap-1 bg-porcelain/95 py-3 backdrop-blur transition-transform duration-500 md:flex ${
              hover && !sizeOpen ? "translate-y-0" : "translate-y-full"
            }`}
          >
            <button
              type="button"
              onClick={() => setSizeOpen(true)}
              className="cursor-pointer text-[11.5px] tracking-[0.08em] text-ink transition-colors hover:text-bronze"
            >
              افزودنِ سریع
            </button>
          </div>
        ) : null}

        {sizeOpen ? (
          <div className="absolute inset-x-0 bottom-0 hidden flex-wrap items-center justify-center gap-2 bg-porcelain/97 px-2 py-3 backdrop-blur md:flex">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                disabled={busy}
                onClick={() => void quickAdd(size)}
                className="min-w-9 cursor-pointer border border-ink/15 px-2 py-1 text-[11.5px] text-ink transition-colors hover:border-bronze hover:text-bronze"
              >
                {size}
              </button>
            ))}
          </div>
        ) : null}

        {product.sizes.length === 1 ? (
          <button
            type="button"
            disabled={busy}
            onClick={() => void quickAdd(null)}
            className={`absolute inset-x-0 bottom-0 hidden cursor-pointer items-center justify-center bg-porcelain/95 py-3 text-[11.5px] tracking-[0.08em] text-ink backdrop-blur transition-all duration-500 hover:text-bronze md:flex ${
              hover ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
            }`}
          >
            {busy ? "…" : "افزودن به سبد"}
          </button>
        ) : null}
      </div>

      <div className="mt-3.5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link
            to={`/product/${product.slug}`}
            className="block truncate text-[14px] text-ink transition-colors hover:text-bronze"
          >
            {product.name}
          </Link>
          <p className="eyebrow mt-1 truncate text-[9px] text-ink/35">{product.nameLatin}</p>
          {product.subtitle ? (
            <p className="mt-1.5 truncate text-[11.5px] text-ink/50">{product.subtitle}</p>
          ) : null}
        </div>
        <div className="shrink-0 text-end">
          <p className="text-[13px] text-ink">{toman(product.price)}</p>
          {product.compareAtPrice ? (
            <p className="mt-0.5 text-[11px] text-ink/35 line-through">
              {toman(product.compareAtPrice)}
            </p>
          ) : null}
        </div>
      </div>
    </article>
  );
}
