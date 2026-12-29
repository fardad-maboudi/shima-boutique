import { useState } from "react";
import { useCart } from "@/lib/cart-store";
import { toman } from "@/lib/format";
import type { Product } from "@/lib/types";

const PANELS = [
  {
    id: "details",
    title: "جزئیاتِ بُرش",
    render: (product: Product) => (
      <div className="space-y-3 text-[13.5px] leading-8 text-ink/65">
        <p>{product.description}</p>
        {product.story ? <p className="text-ink/55">{product.story}</p> : null}
      </div>
    ),
  },
  {
    id: "material",
    title: "ماده و مراقبت",
    render: (product: Product) => (
      <dl className="space-y-4 text-[13.5px]">
        <div className="flex gap-4">
          <dt className="w-24 shrink-0 text-ink/40">پارچه</dt>
          <dd className="text-ink/70">{product.material ?? "—"}</dd>
        </div>
        <div className="flex gap-4">
          <dt className="w-24 shrink-0 text-ink/40">مراقبت</dt>
          <dd className="text-ink/70">{product.care ?? "—"}</dd>
        </div>
        <div className="flex gap-4">
          <dt className="w-24 shrink-0 text-ink/40">سایزها</dt>
          <dd className="text-ink/70">{product.sizes.join(" · ")}</dd>
        </div>
        <div className="flex gap-4">
          <dt className="w-24 shrink-0 text-ink/40">موجودی</dt>
          <dd className="text-ink/70">
            {new Intl.NumberFormat("fa-IR").format(product.stock)} قطعه در بوتیک
          </dd>
        </div>
      </dl>
    ),
  },
  {
    id: "shipping",
    title: "ارسال و مرجوعی",
    render: () => (
      <ul className="space-y-3 text-[13.5px] leading-8 text-ink/65">
        <li>· ارسالِ سراسریِ ایران، ۲ تا ۴ روزِ کاری.</li>
        <li>· لاهیجان و گیلان: تحویلِ سریع یا دریافتِ حضوری از بوتیک شیما.</li>
        <li>· تعویض و مرجوعیِ ۷ روزه با بستهٔ باز‌نشده و تگِ اصلی.</li>
      </ul>
    ),
  },
];

export function ProductView({ product }: { product: Product }) {
  const { add } = useCart();
  const [imageIndex, setImageIndex] = useState(0);
  const [size, setSize] = useState<string | null>(product.sizes[0] ?? null);
  const [color, setColor] = useState<string | null>(product.colors[0]?.name ?? null);
  const [quantity, setQuantity] = useState(1);
  const [busy, setBusy] = useState(false);
  const [openPanel, setOpenPanel] = useState<string | null>("details");
  const [zoom, setZoom] = useState(false);

  async function submit() {
    setBusy(true);
    await add({ slug: product.slug, size, color, quantity });
    setBusy(false);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      {/* gallery */}
      <div className="flex flex-col-reverse gap-4 md:flex-row">
        <div className="no-scrollbar flex gap-3 overflow-x-auto md:flex-col md:overflow-visible">
          {product.images.map((image, i) => (
            <button
              key={image}
              type="button"
              onClick={() => setImageIndex(i)}
              className={`img-fade h-[110px] w-[80px] shrink-0 cursor-pointer overflow-hidden bg-bone-2 transition-opacity md:h-[140px] md:w-[100px] ${
                imageIndex === i ? "opacity-100" : "opacity-55 hover:opacity-90"
              }`}
              aria-label={`تصویر ${new Intl.NumberFormat("fa-IR").format(i + 1)}`}
            >
              <img src={image} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>

        <div
          className="img-fade relative aspect-[3/4] flex-1 overflow-hidden bg-bone-2"
          onMouseEnter={() => setZoom(true)}
          onMouseLeave={() => setZoom(false)}
        >
          <img
            src={product.images[imageIndex] ?? product.images[0]}
            alt={product.name}
            className={`h-full w-full object-cover transition-transform duration-[1400ms] ease-out ${
              zoom ? "scale-[1.35]" : "scale-100"
            }`}
          />
          {product.badge ? (
            <span className="absolute start-4 top-4 bg-porcelain/90 px-3 py-1.5 text-[11px] text-ink backdrop-blur">
              {product.badge}
            </span>
          ) : null}
          <span className="eyebrow absolute end-4 top-4 text-[9px] text-ink/40">
            {new Intl.NumberFormat("fa-IR", { minimumIntegerDigits: 2 }).format(imageIndex + 1)}
          </span>
        </div>
      </div>

      {/* info */}
      <div className="lg:sticky lg:top-[130px] lg:self-start">
        <div className="flex items-center gap-4">
          <span className="eyebrow text-bronze">
            {product.audience === "men"
              ? "Menswear"
              : product.audience === "unisex"
                ? "Unisex"
                : "Womenswear"}
          </span>
          <span className="h-px w-8 bg-ink/20" />
          <span className="eyebrow text-ink/40">{product.nameLatin}</span>
        </div>

        <h1 className="mt-4 text-[30px] font-extralight leading-tight text-ink md:text-[40px]">
          {product.name}
        </h1>
        {product.subtitle ? (
          <p className="mt-3 text-[14px] text-ink/55">{product.subtitle}</p>
        ) : null}

        <div className="mt-7 flex items-end gap-4">
          <p className="text-[19px] font-light text-ink">{toman(product.price)}</p>
          {product.compareAtPrice ? (
            <p className="text-[14px] text-ink/35 line-through">
              {toman(product.compareAtPrice)}
            </p>
          ) : null}
        </div>
        <p className="mt-1.5 text-[11.5px] text-ink/40">
          شاملِ مالیات بر ارزش افزوده · ارسالِ سراسری
        </p>

        <div className="mt-8 h-px w-full bg-ink/12" />

        {product.colors.length > 0 ? (
          <div className="mt-8">
            <p className="micro-fa text-ink/45">
              رنگ · <span className="text-ink">{color}</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {product.colors.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setColor(item.name)}
                  aria-label={item.name}
                  className={`h-9 w-9 cursor-pointer rounded-full border transition-all ${
                    color === item.name
                      ? "border-ink ring-1 ring-ink/20 ring-offset-2 ring-offset-bone"
                      : "border-ink/20 hover:border-ink/50"
                  }`}
                  style={{ backgroundColor: item.hex }}
                />
              ))}
            </div>
          </div>
        ) : null}

        {product.sizes.length > 1 ? (
          <div className="mt-8">
            <div className="flex items-center justify-between">
              <p className="micro-fa text-ink/45">
                سایز · <span className="text-ink">{size}</span>
              </p>
              <span className="text-[11.5px] text-ink/40">راهنمایِ اندازه</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSize(item)}
                  className={`min-w-[52px] cursor-pointer border px-3 py-2.5 text-[13px] transition-colors ${
                    size === item
                      ? "border-ink bg-ink text-bone"
                      : "border-ink/15 text-ink/70 hover:border-ink/45"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-8 flex items-stretch gap-3">
          <div className="flex items-center border border-ink/15">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="h-12 w-11 cursor-pointer text-ink/60 transition-colors hover:text-ink"
              aria-label="کاهش"
            >
              −
            </button>
            <span className="w-9 text-center text-[13px]">
              {new Intl.NumberFormat("fa-IR").format(quantity)}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(10, q + 1))}
              className="h-12 w-11 cursor-pointer text-ink/60 transition-colors hover:text-ink"
              aria-label="افزایش"
            >
              +
            </button>
          </div>
          <button
            type="button"
            onClick={() => void submit()}
            disabled={busy}
            className="flex h-12 flex-1 cursor-pointer items-center justify-center bg-ink text-[13.5px] text-bone transition-colors hover:bg-bronze disabled:opacity-50"
          >
            {busy ? "…" : "افزودن به سبدِ خرید"}
          </button>
        </div>

        <p className="mt-4 text-[11.5px] leading-6 text-ink/45">
          ارسالِ رایگان برای سفارش‌های بالای ۱۵ میلیون تومان · تحویلِ ۲ تا ۴ روزِ کاری
        </p>

        {/* panels */}
        <div className="mt-10 hairline-t">
          {PANELS.map((panel) => {
            const open = openPanel === panel.id;
            return (
              <div key={panel.id} className="hairline-b">
                <button
                  type="button"
                  onClick={() => setOpenPanel(open ? null : panel.id)}
                  className="flex w-full cursor-pointer items-center justify-between py-5 text-start"
                >
                  <span className="text-[14px] text-ink">{panel.title}</span>
                  <span
                    className={`text-ink/40 transition-transform duration-500 ${
                      open ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid overflow-hidden transition-all duration-500 ease-out ${
                    open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden pb-6">{panel.render(product)}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
