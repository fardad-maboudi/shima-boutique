const faNumber = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 });

/** ۱۲٬۹۰۰٬۰۰۰ */
export function faDigits(value: number | string): string {
  return typeof value === "number" ? faNumber.format(value) : value;
}

/** ۱۲٬۹۰۰٬۰۰۰ تومان */
export function toman(value: number): string {
  return `${faNumber.format(value)} تومان`;
}

/** Convert Persian/Arabic-Indic numerals to ASCII digits for validation */
export function normalizeDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

const faDateFmt = new Intl.DateTimeFormat("fa-IR", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export function faDate(value: Date | string): string {
  const d = typeof value === "string" ? new Date(value) : value;
  return faDateFmt.format(d);
}

export function faDateShort(value: Date | string): string {
  const d = typeof value === "string" ? new Date(value) : value;
  return new Intl.DateTimeFormat("fa-IR", { year: "numeric", month: "long" }).format(d);
}

export const FREE_SHIPPING_THRESHOLD = 15_000_000;
export const SHIPPING_FLAT = 450_000;

export function shippingFor(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT;
}
