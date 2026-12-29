import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { toman } from "@/lib/format";
import { searchProducts } from "@/lib/store";

export function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 120);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [open]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const term = query.trim();
    if (term.length < 2) return [];
    return searchProducts(term).slice(0, 6);
  }, [query]);

  if (!open) return null;

  const handleClose = () => {
    setQuery("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[80] flex flex-col bg-porcelain/98 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-[1100px] items-center justify-between px-4 pt-6 md:px-10">
        <span className="eyebrow text-ink/40">Search</span>
        <button
          type="button"
          onClick={handleClose}
          aria-label="بستن"
          className="cursor-pointer text-ink transition-opacity hover:opacity-50"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
            <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </button>
      </div>

      <div className="mx-auto w-full max-w-[1100px] px-4 pt-12 md:px-10">
        <div className="hairline-b flex items-center gap-4 pb-4">
          <svg
            width="20"
            height="20"
            viewBox="0 0 17 17"
            fill="none"
            className="text-ink/50"
            aria-hidden
          >
            <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.2" />
            <path d="M11.5 11.5 16 16" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="نامِ محصول، کالکشن یا دسته را بنویسید…"
            className="w-full bg-transparent text-[20px] font-light text-ink outline-none placeholder:text-ink/30 md:text-[28px]"
          />
        </div>

        <div className="mt-9 max-h-[58vh] overflow-y-auto pb-16">
          {query.trim().length < 2 ? (
            <div className="flex flex-wrap gap-2">
              {["پالتو", "ابریشم", "چرم", "بافت", "کت", "شال"].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setQuery(tag)}
                  className="cursor-pointer rounded-full border border-ink/15 px-4 py-1.5 text-[13px] text-ink/70 transition-colors hover:border-bronze hover:text-bronze"
                >
                  {tag}
                </button>
              ))}
            </div>
          ) : results.length === 0 ? (
            <p className="text-[13px] text-ink/40">نتیجه‌ای یافت نشد.</p>
          ) : (
            <ul className="divide-y divide-ink/10">
              {results.map((product) => (
                <li key={product.slug}>
                  <Link
                    to={`/product/${product.slug}`}
                    onClick={handleClose}
                    className="group flex items-center gap-5 py-4"
                  >
                    <div className="img-fade h-24 w-[72px] shrink-0 overflow-hidden bg-bone-2">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-[15px] text-ink transition-colors group-hover:text-bronze">
                        {product.name}
                      </p>
                      <p className="eyebrow mt-1 text-[9px] text-ink/35">{product.nameLatin}</p>
                    </div>
                    <p className="text-[13px] text-ink/60">{toman(product.price)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
