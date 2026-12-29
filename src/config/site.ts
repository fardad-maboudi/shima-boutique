/**
 * Single source of truth for Shima Boutique (shima شیما) storefront identity and navigation.
 */
export const siteConfig = {
  name: "shima شیما",
  brandLatin: "Boutique Shima",
  brandPersian: "شیما",
  fullName: "بوتیک شیما",
  tagline: "پوشاک منتخب و استایل ترک",
  description:
    "بوتیک شیما؛ انتخاب‌های ویژهٔ پوشاک ترک و کالکشن‌های فصلی با دوخت و پارچهٔ ممتاز در لاهیجان.",
  logoUrl: "/images/shima-logo.png",
  markUrl: "/images/shima-mark.png",
  address: "لاهیجان، خیابان شیشه‌گران، روبه‌روی خیابان نیما",
  hours: "شنبه تا پنج‌شنبه — ۱۰ تا ۲۱",
  phoneDisplay: "۰۱۳-۴۲۲۳۱۴۲۵",
  phoneHref: "tel:01342231425",
  phoneRaw: "01342231425",
  instagramHandle: "@boutique.shima",
  instagramUrl: "https://instagram.com/boutique.shima",
  telegramHandle: "t.me/Shimaboutiq",
  telegramUrl: "https://t.me/Shimaboutiq",
  ticker: [
    "ارسالِ رایگان برای سفارش‌های بالای ۱۵ میلیون تومان",
    "کالکشنِ جدیدِ پاییز و زمستان ۱۴۰۴ در بوتیک شیما",
    "انتخاب‌های ویژهٔ پوشاک ترک در لاهیجان، خیابان شیشه‌گران",
    "بسته‌بندیِ اختصاصی و ارسالِ سراسری به تمامِ ایران",
  ],
  navLinks: [
    { label: "فروشگاه", href: "/shop", mega: true },
    { label: "کالکشن‌ها", href: "/collections", mega: false },
    { label: "مجله", href: "/journal", mega: false },
    { label: "درباره شیما", href: "/about", mega: false },
  ],
} as const;

export default siteConfig;
