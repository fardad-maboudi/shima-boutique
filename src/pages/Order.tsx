import { Link, useParams } from "react-router-dom";
import { faDate, toman } from "@/lib/format";
import { getOrderByNumber } from "@/lib/store";
import NotFoundPage from "./NotFound";

export default function OrderPage() {
  const { orderNumber } = useParams<{ orderNumber: string }>();
  const order = orderNumber ? getOrderByNumber(orderNumber) : null;
  if (!order) return <NotFoundPage />;

  return (
    <>
      <section className="bg-ink text-bone">
        <div className="mx-auto max-w-[900px] px-4 py-16 md:px-10 md:py-24">
          <div className="flex items-center gap-4">
            <span className="eyebrow text-bronze-2/80">Confirmed</span>
            <span className="h-px w-10 bg-bone/30" />
            <span className="eyebrow text-bone/50">{faDate(order.createdAt)}</span>
          </div>
          <h1 className="mt-6 text-[32px] font-extralight leading-[1.25] md:text-[48px]">
            سپاس، {order.fullName}
          </h1>
          <p className="mt-5 max-w-xl text-[14px] leading-9 text-bone/65">
            سفارشِ شما در بوتیک شیما ثبت شد. قطعات ظرفِ دو ساعتِ کاری آماده‌سازی و برای ارسال
            بسته‌بندی می‌شوند.
          </p>

          <div className="mt-10 grid gap-6 border-t border-bone/15 pt-8 sm:grid-cols-3">
            <div>
              <p className="eyebrow text-bone/40">Order</p>
              <p dir="ltr" className="mt-3 text-[14px] text-bone/85">
                {order.orderNumber}
              </p>
            </div>
            <div>
              <p className="eyebrow text-bone/40">Total</p>
              <p className="mt-3 text-[14px] text-bone/85">{toman(order.total)}</p>
            </div>
            <div>
              <p className="eyebrow text-bone/40">Status</p>
              <p className="mt-3 text-[14px] text-bronze-2">تأییدِ سفارش</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[900px] px-4 py-14 md:px-10 md:py-20">
        <p className="eyebrow text-ink/40">Items</p>
        <ul className="mt-7 divide-y divide-ink/10">
          {order.items.map((item) => (
            <li key={item.id} className="flex gap-5 py-6">
              <div className="img-fade h-[130px] w-[95px] shrink-0 overflow-hidden bg-bone-2">
                <img
                  src={item.image ?? ""}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col">
                <Link
                  to={`/product/${item.productSlug}`}
                  className="text-[15px] text-ink transition-colors hover:text-bronze"
                >
                  {item.name}
                </Link>
                <p className="mt-2 text-[12px] text-ink/50">
                  {item.size ? `سایز ${item.size}` : "تک‌سایز"}
                  {item.color ? ` · ${item.color}` : ""} ·{" "}
                  {new Intl.NumberFormat("fa-IR").format(item.quantity)} عدد
                </p>
                <p className="mt-auto text-[13px] text-ink/70">
                  {toman(item.unitPrice * item.quantity)}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10 bg-porcelain p-7">
          <p className="eyebrow text-ink/40">Delivery</p>
          <div className="mt-5 space-y-2.5 text-[13.5px] leading-8 text-ink/70">
            <p>{order.fullName}</p>
            <p>
              {order.province}، {order.city}
            </p>
            <p className="leading-8">{order.address}</p>
            <p dir="ltr" className="text-left">
              {order.phone}
            </p>
            {order.postalCode ? (
              <p dir="ltr" className="text-left">
                {order.postalCode}
              </p>
            ) : null}
            {order.note ? <p className="pt-3 text-ink/50">یادداشت: {order.note}</p> : null}
          </div>

          <div className="mt-7 hairline-t pt-5 text-[13.5px]">
            <div className="flex justify-between text-ink/70">
              <span>جمعِ قطعات</span>
              <span>{toman(order.subtotal)}</span>
            </div>
            <div className="mt-3 flex justify-between text-ink/70">
              <span>ارسال</span>
              <span>{order.shipping === 0 ? "رایگان" : toman(order.shipping)}</span>
            </div>
            <div className="mt-4 flex justify-between border-t border-ink/10 pt-4 text-[16px] text-ink">
              <span>مبلغِ نهایی</span>
              <span>{toman(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            to="/shop"
            className="bg-ink px-7 py-3.5 text-[13px] text-bone transition-colors hover:bg-bronze"
          >
            ادامهٔ خرید
          </Link>
          <Link
            to="/journal"
            className="border border-ink/20 px-7 py-3.5 text-[13px] text-ink transition-colors hover:border-bronze hover:text-bronze"
          >
            خواندنِ مجلهٔ شیما
          </Link>
        </div>
      </section>
    </>
  );
}
