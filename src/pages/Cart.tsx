import { Link } from "react-router-dom";
import { useCart } from "@/lib/cart-store";
import { toman } from "@/lib/format";

export default function CartPage() {
  const { cart, update, remove, clear, pending } = useCart();

  return (
    <>
      <section className="hairline-b border-ink/10">
        <div className="mx-auto max-w-[1680px] px-4 py-12 md:px-10 md:py-16">
          <div className="flex items-center gap-4">
            <span className="eyebrow text-bronze">Bag</span>
            <span className="h-px w-10 bg-ink/25" />
            <span className="eyebrow text-ink/40">
              {cart.count > 0
                ? `${new Intl.NumberFormat("fa-IR").format(cart.count)} قطعه`
                : "Empty"}
            </span>
          </div>
          <h1 className="mt-5 text-[32px] font-extralight leading-[1.2] text-ink md:text-[48px]">
            سبدِ خرید
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-[1680px] px-4 py-12 md:px-10 md:py-16">
        {cart.lines.length === 0 ? (
          <div className="py-24 text-center">
            <p className="eyebrow text-ink/30">Empty Bag</p>
            <p className="mt-5 text-[16px] text-ink/60">سبدِ شما خالی است.</p>
            <Link
              to="/shop"
              className="mt-8 inline-block bg-ink px-7 py-3.5 text-[13px] text-bone transition-colors hover:bg-bronze"
            >
              گشتن در فروشگاه
            </Link>
          </div>
        ) : (
          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
            <ul className="divide-y divide-ink/10">
              {cart.lines.map((line) => (
                <li key={line.id} className="flex gap-5 py-7">
                  <Link to={`/product/${line.slug}`} className="shrink-0">
                    <div className="img-fade h-[170px] w-[125px] overflow-hidden bg-bone-2">
                      <img
                        src={line.image ?? ""}
                        alt={line.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link
                          to={`/product/${line.slug}`}
                          className="text-[16px] text-ink transition-colors hover:text-bronze"
                        >
                          {line.name}
                        </Link>
                        <p className="eyebrow mt-1 text-[9px] text-ink/35">{line.nameLatin}</p>
                        <p className="mt-2 text-[12px] text-ink/50">
                          {line.size ? `سایز ${line.size}` : "تک‌سایز"}
                          {line.color ? ` · ${line.color}` : ""}
                        </p>
                      </div>
                      <p className="shrink-0 text-[14px] text-ink">{toman(line.lineTotal)}</p>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-6">
                      <div className="flex items-center border border-ink/15">
                        <button
                          type="button"
                          disabled={pending}
                          onClick={() => void update(line.id, line.quantity - 1)}
                          className="h-10 w-10 cursor-pointer text-ink/60 transition-colors hover:text-ink disabled:opacity-40"
                          aria-label="کاهش"
                        >
                          −
                        </button>
                        <span className="w-9 text-center text-[13px]">
                          {new Intl.NumberFormat("fa-IR").format(line.quantity)}
                        </span>
                        <button
                          type="button"
                          disabled={pending}
                          onClick={() => void update(line.id, line.quantity + 1)}
                          className="h-10 w-10 cursor-pointer text-ink/60 transition-colors hover:text-ink disabled:opacity-40"
                          aria-label="افزایش"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => void remove(line.id)}
                        className="cursor-pointer text-[12px] text-ink/45 transition-colors hover:text-red-500"
                      >
                        حذف
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <aside className="lg:sticky lg:top-[130px] lg:self-start">
              <div className="bg-porcelain p-7">
                <p className="eyebrow text-ink/40">Summary</p>
                <div className="mt-6 space-y-3 text-[13.5px]">
                  <div className="flex justify-between text-ink/70">
                    <span>جمعِ قطعات</span>
                    <span>{toman(cart.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-ink/70">
                    <span>ارسال</span>
                    <span>{cart.shipping === 0 ? "رایگان" : toman(cart.shipping)}</span>
                  </div>
                  <div className="mt-4 hairline-t pt-4 text-[16px] text-ink">
                    <div className="flex justify-between">
                      <span>مبلغِ نهایی</span>
                      <span>{toman(cart.total)}</span>
                    </div>
                  </div>
                </div>
                <Link
                  to="/checkout"
                  className="mt-7 flex h-12 items-center justify-center bg-ink text-[13.5px] text-bone transition-colors hover:bg-bronze"
                >
                  ادامه و پرداخت
                </Link>
                <button
                  type="button"
                  onClick={() => void clear()}
                  className="mt-4 w-full cursor-pointer text-[12px] text-ink/40 transition-colors hover:text-ink"
                >
                  خالی کردنِ سبد
                </button>
              </div>

              <div className="mt-7 space-y-3 text-[12.5px] leading-7 text-ink/50">
                <p>· ارسالِ رایگان برای سفارش‌های بالای ۱۵ میلیون تومان</p>
                <p>· مرجوعی و تعویضِ ۷ روزه با بستهٔ باز‌نشده</p>
                <p>· ارسالِ سراسری از لاهیجان به تمامِ ایران</p>
              </div>
            </aside>
          </div>
        )}
      </section>
    </>
  );
}
