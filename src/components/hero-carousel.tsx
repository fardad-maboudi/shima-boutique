import { useCallback, useEffect, useState, type KeyboardEvent, type ReactNode } from "react";
import { faDigits } from "@/lib/format";

export interface HeroSlide {
  src: string;
  alt: string;
  objectPosition?: string;
}

const AUTO_ADVANCE_MS = 5500;
const FADE_DURATION_MS = 900;

export function HeroCarousel({
  slides,
  children,
  footer,
}: {
  slides: readonly HeroSlide[];
  children: ReactNode;
  footer?: ReactNode;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (slides.length <= 1 || isPaused || prefersReducedMotion) return;

    let timer: number | undefined;
    const scheduleNext = () => {
      window.clearTimeout(timer);
      if (document.hidden) return;
      timer = window.setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % slides.length);
      }, AUTO_ADVANCE_MS);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        window.clearTimeout(timer);
      } else {
        scheduleNext();
      }
    };

    scheduleNext();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [activeIndex, isPaused, prefersReducedMotion, slides.length]);

  const goToSlide = useCallback(
    (index: number) => {
      setActiveIndex(((index % slides.length) + slides.length) % slides.length);
    },
    [slides.length],
  );

  const handleDotsKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (slides.length <= 1) return;
    // Document is RTL: ArrowLeft moves to next slide, ArrowRight to previous
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToSlide(activeIndex + 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goToSlide(activeIndex - 1);
    }
  };

  return (
    <section
      className="relative isolate overflow-hidden"
      aria-roledescription="carousel"
      aria-label="گالریِ کالکشنِ فصل"
    >
      <div className="relative h-[86svh] min-h-[560px] w-full overflow-hidden bg-ink-2">
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.src}
              aria-hidden={!isActive}
              className={`pointer-events-none absolute inset-0 transition-opacity duration-[900ms] ease-[cubic-bezier(0.23,1,0.32,1)] will-change-[opacity] ${
                isActive ? "z-10 opacity-100" : "z-0 opacity-0"
              }`}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                loading="eager"
                fetchPriority={index === 0 ? "high" : "auto"}
                decoding="async"
                className="h-full w-full object-cover will-change-transform"
                style={{
                  objectPosition: slide.objectPosition ?? "center",
                  transform:
                    isActive && mounted && !prefersReducedMotion ? "scale(1.06)" : "scale(1)",
                  transitionProperty: "transform",
                  transitionDuration: isActive ? "6500ms" : "0ms",
                  transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
                  transitionDelay: isActive ? "0ms" : `${FADE_DURATION_MS}ms`,
                }}
              />
            </div>
          );
        })}

        <div
          className="pointer-events-none absolute inset-0 z-20"
          style={{
            backgroundImage:
              "linear-gradient(to top, rgba(22,19,15,0.74) 0%, rgba(22,19,15,0.2) 44%, rgba(22,19,15,0.34) 100%), linear-gradient(to left, rgba(22,19,15,0.42) 0%, rgba(22,19,15,0.12) 52%, rgba(22,19,15,0) 100%)",
          }}
        />

        <div className="relative z-30 mx-auto flex h-full max-w-[1680px] flex-col justify-end px-4 pb-7 md:px-10 md:pb-10">
          {children}

          {slides.length > 1 ? (
            <div
              role="group"
              aria-label="انتخابِ تصویرِ بنر"
              onKeyDown={handleDotsKeyDown}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocusCapture={() => setIsPaused(true)}
              onBlurCapture={() => setIsPaused(false)}
              className="mt-6 flex items-center justify-center gap-0.5 self-center"
            >
              {slides.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => goToSlide(index)}
                    aria-label={`تصویرِ ${faDigits(index + 1)} از ${faDigits(slides.length)}`}
                    aria-pressed={isActive}
                    className="group flex h-7 w-7 cursor-pointer items-center justify-center focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-bone"
                  >
                    <span
                      className={`h-2 w-2 rounded-full bg-bone transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                        isActive
                          ? "scale-100 opacity-100"
                          : "scale-75 opacity-35 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-75"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          ) : null}

          {footer}
        </div>
      </div>
    </section>
  );
}
