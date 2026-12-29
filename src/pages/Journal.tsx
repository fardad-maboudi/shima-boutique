import { Link } from "react-router-dom";
import { Reveal } from "@/components/reveal";
import { faDigits } from "@/lib/format";
import { getJournalPosts } from "@/lib/store";

export default function JournalPage() {
  const posts = getJournalPosts();
  const [lead, ...rest] = posts;

  return (
    <>
      <section className="hairline-b border-ink/10">
        <div className="mx-auto max-w-[1680px] px-4 py-14 md:px-10 md:py-20">
          <div className="flex items-center gap-4">
            <span className="eyebrow text-bronze">Journal</span>
            <span className="h-px w-10 bg-ink/25" />
            <span className="eyebrow text-ink/40">Notes from Boutique Shima</span>
          </div>
          <h1 className="mt-5 text-[34px] font-extralight leading-[1.2] text-ink md:text-[54px]">
            مجلهٔ شیما
          </h1>
          <p className="mt-5 max-w-xl text-[14px] leading-8 text-ink/60">
            آنچه پشتِ هر انتخاب اتفاق می‌افتد: شناختِ پارچه، ترکیبِ رنگ‌ها، و شیوهٔ ساختنِ
            کمدی که سال‌ها می‌مانَد.
          </p>
        </div>
      </section>

      {lead ? (
        <section className="mx-auto max-w-[1680px] px-4 py-14 md:px-10 md:py-20">
          <Reveal>
            <Link
              to={`/journal/${lead.slug}`}
              className="group grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-14"
            >
              <div className="img-fade relative aspect-[16/11] overflow-hidden bg-bone-2">
                <img
                  src={lead.image}
                  alt={lead.title}
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                />
                <span className="eyebrow absolute start-4 top-4 bg-porcelain/90 px-3 py-1.5 text-[9px] text-ink backdrop-blur">
                  {lead.kicker}
                </span>
              </div>
              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-3">
                  <span className="eyebrow text-bronze">Feature</span>
                  <span className="h-px w-6 bg-ink/20" />
                  <span className="text-[11px] text-ink/40">
                    {faDigits(lead.readMinutes)} دقیقه
                  </span>
                </div>
                <h2 className="mt-4 text-[26px] font-extralight leading-[1.35] text-ink transition-colors group-hover:text-bronze md:text-[36px]">
                  {lead.title}
                </h2>
                <p className="mt-5 text-[14px] leading-9 text-ink/60">{lead.excerpt}</p>
                <span className="mt-7 inline-flex items-center gap-3 border-b border-ink/25 pb-1.5 text-[13px] text-ink transition-colors group-hover:border-bronze group-hover:text-bronze">
                  خواندنِ یادداشت
                  <span className="transition-transform duration-500 group-hover:-translate-x-1">
                    ←
                  </span>
                </span>
              </div>
            </Link>
          </Reveal>
        </section>
      ) : null}

      <section className="hairline-t border-ink/10">
        <div className="mx-auto max-w-[1680px] px-4 py-16 md:px-10 md:py-24">
          <div className="grid gap-12 md:grid-cols-3 md:gap-7">
            {rest.map((post, i) => (
              <Reveal key={post.slug} delay={i * 110}>
                <Link to={`/journal/${post.slug}`} className="group block">
                  <div className="img-fade aspect-[4/3] overflow-hidden bg-bone-2">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="mt-5 flex items-center gap-3">
                    <span className="eyebrow text-bronze">{post.kicker}</span>
                    <span className="h-px w-6 bg-ink/20" />
                    <span className="text-[11px] text-ink/40">
                      {faDigits(post.readMinutes)} دقیقه
                    </span>
                  </div>
                  <h3 className="mt-3 text-[18px] font-light leading-8 text-ink transition-colors group-hover:text-bronze md:text-[20px]">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-7 text-ink/55">{post.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
