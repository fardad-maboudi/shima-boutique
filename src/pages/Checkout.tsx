import { useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "@/lib/cart-store";
import { toman } from "@/lib/format";
import { createOrder } from "@/lib/store";

const PROVINCES = [
  "گیلان",
  "تهران",
  "البرز",
  "اصفهان",
  "فارس",
  "خراسان رضوی",
  "آذربایجان شرقی",
  "مازندران",
  "خوزستان",
  "کرمان",
  "یزد",
  "قم",
  "سایر استان‌ها",
];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, clear } = useCart();
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    province: "گیلان",
    city: "",
    address: "",
    postalCode: "",
    note: "",
    giftWrap: false,
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError("");
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const result = createOrder(form, cart);
    if (!result.ok) {
      setError(result.message);
      setBusy(false);
      return;
    }
    await clear();
    navigate(`/order/${result.order.orderNumber}`);
  }

  if (cart.lines.length === 0) {
    return (
      <section className="mx-auto max-w-[1680px] px-4 py-24 text-center md:px-10">
        <p className="eyebrow text-ink/30">Checkout</p>
        <h1 className="mt-5 text-[30px] font-extralight text-ink md:text-[44px]">
          سبدِ خریدِ شما خالی است
        </h1>
        <p className="mt-4 text-[14px] text-ink/60">
          پیش از ثبتِ سفارش، چند قطعه از کالکشنِ جدیدِ شیما را ببینید.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-block bg-ink px-7 py-3.5 text-[13px] text-bone transition-colors hover:bg-bronze"
        >
          گشتن در فروشگاه
        </Link>
      </section>
    );
  }

  return (
    <>
      <section className="hairline-b border-ink/10">
        <div className="mx-auto max-w-[1680px] px-4 py-12 md:px-10 md:py-16">
          <div className="flex items-center gap-4">
            <span className="eyebrow text-bronze">Checkout</span>
            <span className="h-px w-10 bg-ink/25" />
            <span className="eyebrow text-ink/40">Step 01 / 01</span>
          </div>
          <h1 className="mt-5 text-[32px] font-extralight leading-[1.2] text-ink md:text-[48px]">
            ثبتِ سفارش
          </h1>
        </div>
      </section>

      <form
        onSubmit={submit}
        className="mx-auto grid max-w-[1680px] gap-12 px-4 py-12 md:px-10 md:py-16 lg:grid-cols-[1.35fr_1fr] lg:gap-20"
      >
        <div>
          <p className="eyebrow text-ink/40">Delivery Details</p>
          <h2 className="mt-4 text-[20px] font-light text-ink md:text-[24px]">
            نشانیِ تحویل
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Field label="نام و نامِ خانوادگی" required>
              <input
                value={form.fullName}
                onChange={(e) => set("fullName", e.target.value)}
                className="input-base"
                placeholder="مثال: نازنین رستمی"
                required
              />
            </Field>

            <Field label="شمارهٔ همراه" required hint="LTR">
              <input
                dir="ltr"
                value={form.phone}
                onChange={(e) => set("phone", e.target.value)}
                className="input-base text-left"
                placeholder="0912 000 0000"
                inputMode="tel"
                required
              />
            </Field>

            <Field label="رایانامه" hint="اختیاری">
              <input
                dir="ltr"
                type="email"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                className="input-base text-left"
                placeholder="name@domain.com"
              />
            </Field>

            <Field label="استان" required>
              <select
                value={form.province}
                onChange={(e) => set("province", e.target.value)}
                className="input-base cursor-pointer"
              >
                {PROVINCES.map((province) => (
                  <option key={province} value={province}>
                    {province}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="شهر" required>
              <input
                value={form.city}
                onChange={(e) => set("city", e.target.value)}
                className="input-base"
                placeholder="مثال: لاهیجان"
                required
              />
            </Field>

            <Field label="کدِ پستی" hint="اختیاری">
              <input
                dir="ltr"
                value={form.postalCode}
                onChange={(e) => set("postalCode", e.target.value)}
                className="input-base text-left"
                placeholder="1234567890"
                inputMode="numeric"
              />
            </Field>

            <div className="md:col-span-2">
              <Field label="نشانیِ کاملِ پستی" required>
                <textarea
                  value={form.address}
                  onChange={(e) => set("address", e.target.value)}
                  rows={3}
                  className="input-base resize-none"
                  placeholder="خیابان، کوچه، پلاک، واحد"
                  required
                />
              </Field>
            </div>

            <div className="md:col-span-2">
              <Field label="یادداشتِ سفارش" hint="اختیاری">
                <textarea
                  value={form.note}
                  onChange={(e) => set("note", e.target.value)}
                  rows={2}
                  className="input-base resize-none"
                  placeholder="مثلاً: تحویل پس از ساعت ۱۷"
                />
              </Field>
            </div>
          </div>

          <label className="mt-8 flex cursor-pointer items-start gap-4 border border-ink/12 p-5">
            <input
              type="checkbox"
              checked={form.giftWrap}
              onChange={(e) => set("giftWrap", e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#a9865a]"
            />
            <span>
              <span className="block text-[14px] text-ink">بسته‌بندیِ هدیه</span>
              <span className="mt-1 block text-[12.5px] text-ink/50">
                جعبهٔ اختصاصیِ شیما، کاغذِ ابریشمی و کارتِ هدیه — رایگان.
              </span>
            </span>
          </label>

          {error ? (
            <p className="mt-6 border-s-2 border-red-500 bg-red-500/5 px-4 py-3 text-[13px] text-red-600">
              {error}
            </p>
          ) : null}
        </div>

        <aside className="lg:sticky lg:top-[130px] lg:self-start">
          <div className="bg-porcelain p-7">
            <p className="eyebrow text-ink/40">Your Order</p>
            <ul className="mt-6 space-y-5">
              {cart.lines.map((line) => (
                <li key={line.id} className="flex gap-4">
                  <div className="img-fade h-20 w-[58px] shrink-0 overflow-hidden bg-bone-2">
                    <img
                      src={line.image ?? ""}
                      alt={line.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <p className="text-[13.5px] leading-6 text-ink">{line.name}</p>
                    <p className="mt-1 text-[11px] text-ink/45">
                      {line.size ? `سایز ${line.size}` : "تک‌سایز"}
                      {line.color ? ` · ${line.color}` : ""} ·{" "}
                      {new Intl.NumberFormat("fa-IR").format(line.quantity)} عدد
                    </p>
                  </div>
                  <p className="shrink-0 text-[12.5px] text-ink/70">{toman(line.lineTotal)}</p>
                </li>
              ))}
            </ul>

            <div className="mt-7 hairline-t pt-5 text-[13.5px]">
              <div className="flex justify-between text-ink/70">
                <span>جمعِ قطعات</span>
                <span>{toman(cart.subtotal)}</span>
              </div>
              <div className="mt-3 flex justify-between text-ink/70">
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

            <button
              type="submit"
              disabled={busy}
              className="mt-7 flex h-12 w-full cursor-pointer items-center justify-center bg-ink text-[13.5px] text-bone transition-colors hover:bg-bronze disabled:opacity-50"
            >
              {busy ? "در حالِ ثبت…" : "ثبتِ سفارش"}
            </button>
            <p className="mt-4 text-[11.5px] leading-6 text-ink/45">
              پرداخت در این نسخهٔ نمایشی ثبت می‌شود و مبلغی دریافت نمی‌گردد.
            </p>
          </div>

          <Link
            to="/cart"
            className="mt-5 inline-block text-[12.5px] text-ink/50 transition-colors hover:text-bronze"
          >
            بازگشت به سبدِ خرید
          </Link>
        </aside>
      </form>
    </>
  );
}

function Field({
  label,
  hint,
  required,
  children,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between">
        <span className="micro-fa text-ink/50">
          {label}
          {required ? <span className="text-bronze"> *</span> : null}
        </span>
        {hint ? <span className="text-[11px] text-ink/35">{hint}</span> : null}
      </span>
      <span className="mt-3 block">{children}</span>
    </label>
  );
}
