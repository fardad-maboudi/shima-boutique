import { Link, useParams } from "react-router-dom";
import { Reveal } from "@/components/reveal";
import { faDigits } from "@/lib/format";
import { getJournalPost, getJournalPosts } from "@/lib/store";
import NotFoundPage from "./NotFound";

export default function JournalPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getJournalPost(slug) : null;
  if (!post) return <NotFoundPage />;

  const others = getJournalPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  return (
    <>
      <article>
        <header className="hairline-b border-ink/10">
          <div className="mx-auto max-w-[900px] px-4 py-14 text-center md:px-10 md:py-20">
            <div className="flex items-center justify-center gap-4">
              <span className="eyebrow text-bronze">{post.kicker}</span>
              <span className="h-px w-8 bg-ink/20" />
              <span className="eyebrow text-ink/40">{faDigits(post.readMinutes)} min</span>
            </div>
            <h1 className="mt-6 text-[30px] font-extralight leading-[1.35] text-ink md:text-[46px]">
              {post.title}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-[14px] leading-9 text-ink/60">
              {post.excerpt}
            </p>
            <Link
              to="/journal"
              className="link-line mt-8 inline-block text-[12.5px] text-ink/50"
            >
              بازگشت به مجله
            </Link>
          </div>
        </header>

        <div className="mx-auto max-w-[1400px] px-4 py-12 md:px-10 md:py-16">
          <Reveal>
            <div className="img-fade aspect-[16/9] overflow-hidden bg-bone-2">
              <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>

        <div className="mx-auto max-w-[760px] px-4 pb-20 md:px-10 md:pb-28">
          {post.body.map((block, i) => (
            <Reveal key={block.heading} delay={40}>
              <section className="mt-12 first:mt-0">
                <h2 className="text-[19px] font-light text-ink md:text-[23px]">
                  {block.heading}
                </h2>
                <div className="mt-4 h-px w-14 bg-bronze/60" />
                <p className="mt-5 text-[15px] font-light leading-[2.1] text-ink/70 md:text-[16px]">
                  {block.text}
                </p>
                {i === 0 ? (
                  <figure className="mt-10">
                    <div className="img-fade aspect-[4/3] overflow-hidden bg-bone-2">
                      <img
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        className="h-full w-full object-cover grayscale-[35%]"
                      />
                    </div>
                    <figcaption className="mt-3 text-[11.5px] text-ink/40">
                      بوتیک شیما — لاهیجان، ۱۴۰۴
                    </figcaption>
                  </figure>
                ) : null}
              </section>
            </Reveal>
          ))}
        </div>
      </article>

      {others.length > 0 ? (
        <section className="hairline-t border-ink/10 bg-bone-2">
          <div className="mx-auto max-w-[1680px] px-4 py-16 md:px-10 md:py-24">
            <p className="eyebrow text-ink/35">More Reading</p>
            <div className="mt-8 grid gap-10 md:grid-cols-3 md:gap-7">
              {others.map((other) => (
                <Link key={other.slug} to={`/journal/${other.slug}`} className="group block">
                  <div className="img-fade aspect-[4/3] overflow-hidden bg-bone">
                    <img
                      src={other.image}
                      alt={other.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1300ms] ease-out group-hover:scale-[1.05]"
                    />
                  </div>
                  <h3 className="mt-4 text-[17px] font-light leading-8 text-ink transition-colors group-hover:text-bronze">
                    {other.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-7 text-ink/55">{other.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
