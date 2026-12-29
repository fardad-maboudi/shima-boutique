import { Link } from "react-router-dom";
import { useCart } from "@/lib/cart-store";
import { FREE_SHIPPING_THRESHOLD, toman } from "@/lib/format";

export function CartDrawer() {
  const { cart, open, closeCart, update, remove, clear, pending } = useCart();

  const remaining = FREE_SHIPPING_THRESHOLD - cart.subtotal;
  const progress = Math.min(100, (cart.subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <>
      <div
        onClick={closeCart}
        className={`fixed inset-0 z-[90] bg-ink/45 backdrop-blur-[2px] transition-opacity duration-500 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        dir="rtl"
        aria-hidden={!open}
        className={`fixed inset-y-0 start-0 z-[95] flex w-full max-w-[430px] flex-col bg-porcelain shadow-[0_0_60px_rgba(22,19,15,0.18)] transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open
            ? "visible translate-x-0"
            : "pointer-events-none invisible translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 hairline-b">
          <div>
            <p className="text-[15px] font-medium">سبدِ خرید</p>
            <p className="eyebrow mt-1 text-[9px] text-ink/40">
              {cart.count > 0
                ? `${new Intl.NumberFormat("fa-IR").format(cart.count)} قطعه`
                : "Bag"}
            </p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="بستن"
            className="cursor-pointer text-ink transition-opacity hover:opacity-50"
          >
            <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden>
              <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
        </div>

        {cart.lines.length > 0 ? (
          <div className="border-b border-ink/10 bg-bone/60 px-6 py-4">
            <div className="flex items-center justify-between text-[11.5px] text-ink/70">
              <span>
                {remaining > 0
                  ? `${toman(remaining)} تا ارسالِ رایگان`
                  : "ارسالِ رایگان فعال شد"}
              </span>
              <span className="text-bronze">◆</span>
            </div>
            <div className="mt-2 h-[2px] w-full bg-ink/10">
              <div
                className="h-full bg-bronze transition-[width] duration-700"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        ) : null}

        <div className="flex-1 overflow-y-auto px-6">
          {cart.lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <span className="eyebrow text-ink/30">Empty</span>
              <p className="text-[15px] text-ink/60">سبدِ شما خالی است.</p>
              <Link
                to="/shop"
                onClick={closeCart}
                className="mt-2 cursor-pointer border-b border-ink pb-1 text-[13px] text-ink transition-colors hover:text-bronze"
              >
                گشتن در فروشگاه
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-ink/10">
              {cart.lines.map((line) => (
                <li key={line.id} className="flex gap-4 py-6">
                  <Link
                    to={`/product/${line.slug}`}
                    onClick={closeCart}
                    className="shrink-0"
                  >
                    <div className="img-fade h-[132px] w-[96px] overflow-hidden bg-bone-2">
                      <img
                        src={line.image ?? ""}
                        alt={line.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <p className="text-[14px] leading-6 text-ink">{line.name}</p>
                    <p className="mt-1 text-[11px] text-ink/45">
                      {line.size ? `سایز ${line.size}` : "تک‌سایز"}
                      {line.color ? ` · ${line.color}` : ""}
                    </p>
                    <div className="mt-auto flex items-end justify-between">
                      <div className="flex items-center border border-ink/15">
                        <button
                          type="button"
                          disabled={pending}
                          onClick={() => void update(line.id, line.quantity - 1)}
                          className="h-8 w-8 cursor-pointer text-ink/60 transition-colors hover:text-ink disabled:opacity-40"
                          aria-label="کاهش"
                        >
                          −
                        </button>
                        <span className="w-7 text-center text-[12px]">
                          {new Intl.NumberFormat("fa-IR").format(line.quantity)}
                        </span>
                        <button
                          type="button"
                          disabled={pending}
                          onClick={() => void update(line.id, line.quantity + 1)}
                          className="h-8 w-8 cursor-pointer text-ink/60 transition-colors hover:text-ink disabled:opacity-40"
                          aria-label="افزایش"
                        >
                          +
                        </button>
                      </div>
                      <div className="text-end">
                        <p className="text-[13px] text-ink">{toman(line.lineTotal)}</p>
                        <button
                          type="button"
                          onClick={() => void remove(line.id)}
                          className="mt-1 cursor-pointer text-[11px] text-ink/40 transition-colors hover:text-red-500"
                        >
                          حذف
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.lines.length > 0 ? (
          <div className="hairline-t px-6 py-5">
            <div className="space-y-2 text-[13px]">
              <div className="flex justify-between text-ink/70">
                <span>جمعِ قطعات</span>
                <span>{toman(cart.subtotal)}</span>
              </div>
              <div className="flex justify-between text-ink/70">
                <span>ارسال</span>
                <span>{cart.shipping === 0 ? "رایگان" : toman(cart.shipping)}</span>
              </div>
              <div className="flex justify-between pt-2 text-[15px] text-ink hairline-t">
                <span>مبلغِ نهایی</span>
                <span>{toman(cart.total)}</span>
              </div>
            </div>
            <Link
              to="/checkout"
              onClick={closeCart}
              className="mt-5 flex h-12 items-center justify-center bg-ink text-[13.5px] text-bone transition-colors hover:bg-bronze"
            >
              ادامه و پرداخت
            </Link>
            <button
              type="button"
              onClick={() => void clear()}
              className="mt-3 w-full cursor-pointer text-center text-[11.5px] text-ink/40 transition-colors hover:text-ink"
            >
              خالی کردنِ سبد
            </button>
          </div>
        ) : null}
      </aside>
    </>
  );
}
