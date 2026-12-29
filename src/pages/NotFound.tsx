import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[70svh] max-w-[1680px] flex-col items-center justify-center px-4 py-24 text-center md:px-10">
      <span className="eyebrow text-ink/35">Error 404</span>
      <h1 className="mt-6 text-[34px] font-extralight leading-[1.2] text-ink md:text-[52px]">
        این صفحه در بوتیک شیما نیست
      </h1>
      <p className="mt-5 max-w-md text-[14px] leading-9 text-ink/60">
        نشانی‌ای که دنبالش بودید پیدا نشد. شاید قطعهٔ موردِ نظرِ شما از کالکشنِ گذشته باشد.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="bg-ink px-7 py-3.5 text-[13px] text-bone transition-colors hover:bg-bronze"
        >
          بازگشت به خانه
        </Link>
        <Link
          to="/shop"
          className="border border-ink/20 px-7 py-3.5 text-[13px] text-ink transition-colors hover:border-bronze hover:text-bronze"
        >
          گشتن در فروشگاه
        </Link>
      </div>
    </section>
  );
}
