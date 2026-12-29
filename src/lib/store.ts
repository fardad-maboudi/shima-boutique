import {
  categoriesData,
  collectionsData,
  journalData,
  productsData,
} from "@/data/store-data";
import { normalizeDigits, shippingFor } from "@/lib/format";
import type {
  CartSummary,
  Category,
  Collection,
  JournalPost,
  OrderRecord,
  Product,
} from "@/lib/types";

const ORDERS_STORAGE_KEY = "shima_orders_v1";
const SUBSCRIBERS_STORAGE_KEY = "shima_subscribers_v1";

export type ShopFilters = {
  category?: string;
  collection?: string;
  audience?: string;
  sort?: string;
};

export function getProducts(): Product[] {
  return [...productsData].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getFeaturedProducts(limit = 8): Product[] {
  const all = getProducts();
  const featured = all.filter((p) => p.isFeatured);
  return (featured.length > 0 ? featured : all).slice(0, limit);
}

export function getNewArrivals(limit = 6): Product[] {
  return getProducts()
    .filter((p) => p.isNew)
    .slice(0, limit);
}

export function getProduct(slug: string): Product | null {
  return productsData.find((p) => p.slug === slug) ?? null;
}

export function getRelated(product: Product, limit = 4): Product[] {
  const all = getProducts();
  const sameCategory = all.filter(
    (p) => p.slug !== product.slug && p.categorySlug === product.categorySlug,
  );
  const fallback = all.filter((p) => p.slug !== product.slug);
  return (sameCategory.length >= limit ? sameCategory : fallback).slice(0, limit);
}

export function getCategories(): Category[] {
  return [...categoriesData].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getCollections(): Collection[] {
  return [...collectionsData].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getCollection(slug: string): Collection | null {
  return collectionsData.find((c) => c.slug === slug) ?? null;
}

export function getJournalPosts(): JournalPost[] {
  return [...journalData].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getJournalPost(slug: string): JournalPost | null {
  return journalData.find((p) => p.slug === slug) ?? null;
}

export function getShopProducts(filters: ShopFilters): Product[] {
  let all = getProducts();
  if (filters.category && filters.category !== "all") {
    all = all.filter((p) => p.categorySlug === filters.category);
  }
  if (filters.collection && filters.collection !== "all") {
    all = all.filter((p) => p.collectionSlug === filters.collection);
  }
  if (filters.audience && filters.audience !== "all") {
    all = all.filter((p) => p.audience === filters.audience || p.audience === "unisex");
  }
  switch (filters.sort) {
    case "price-asc":
      return [...all].sort((a, b) => a.price - b.price);
    case "price-desc":
      return [...all].sort((a, b) => b.price - a.price);
    case "newest":
      return [...all].sort((a, b) => Number(b.isNew) - Number(a.isNew));
    default:
      return all;
  }
}

export function searchProducts(query: string): Product[] {
  const term = query.trim().toLowerCase();
  if (term.length < 2) return [];
  return getProducts().filter((product) => {
    const haystack = [
      product.name,
      product.nameLatin ?? "",
      product.subtitle ?? "",
      product.description,
      product.categorySlug,
      product.collectionSlug ?? "",
      product.material ?? "",
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(term);
  });
}

export function countProducts(): number {
  return productsData.length;
}

/* ----------------------------------------------------- newsletter */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function subscribeNewsletter(rawEmail: string): {
  ok: boolean;
  message: string;
} {
  const email = rawEmail.trim().toLowerCase();
  if (!EMAIL_RE.test(email)) {
    return { ok: false, message: "نشانیِ رایانامه معتبر نیست." };
  }
  try {
    const raw = window.localStorage.getItem(SUBSCRIBERS_STORAGE_KEY);
    const existing: string[] = raw ? (JSON.parse(raw) as string[]) : [];
    if (existing.includes(email)) {
      return { ok: true, message: "این نشانی پیش‌تر ثبت شده است." };
    }
    window.localStorage.setItem(
      SUBSCRIBERS_STORAGE_KEY,
      JSON.stringify([...existing, email]),
    );
  } catch {
    // ignore storage errors
  }
  return { ok: true, message: "خوش آمدید. نامهٔ بعدیِ شیما برای شما ارسال می‌شود." };
}

/* --------------------------------------------------------- orders */

export type CheckoutPayload = {
  fullName: string;
  phone: string;
  email: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
  note: string;
  giftWrap: boolean;
};

function readOrders(): OrderRecord[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as OrderRecord[]) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function makeOrderNumber(): string {
  const now = new Date();
  const stamp = `${now.getFullYear()}`.slice(2) + String(now.getMonth() + 1).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `SH-${stamp}-${rand}`;
}

export function createOrder(
  payload: CheckoutPayload,
  cart: CartSummary,
): { ok: true; order: OrderRecord } | { ok: false; message: string } {
  const fullName = payload.fullName.trim();
  const phoneNormalized = normalizeDigits(payload.phone).replace(/[\s-]/g, "");
  const province = payload.province.trim();
  const city = payload.city.trim();
  const address = payload.address.trim();

  if (fullName.length < 3) {
    return { ok: false, message: "نامِ کامل را بنویسید." };
  }
  if (!/^0?\d{10,11}$/.test(phoneNormalized)) {
    return { ok: false, message: "شمارهٔ همراه معتبر نیست." };
  }
  if (!province) {
    return { ok: false, message: "استان را انتخاب کنید." };
  }
  if (city.length < 2) {
    return { ok: false, message: "شهر را بنویسید." };
  }
  if (address.length < 10) {
    return { ok: false, message: "نشانیِ کاملِ پستی را بنویسید." };
  }
  if (cart.lines.length === 0) {
    return { ok: false, message: "سبدِ خرید خالی است." };
  }

  const shipping = shippingFor(cart.subtotal);
  const order: OrderRecord = {
    orderNumber: makeOrderNumber(),
    fullName,
    phone: payload.phone.trim(),
    email: payload.email.trim() || null,
    province,
    city,
    address,
    postalCode: payload.postalCode.trim() || null,
    note: payload.note.trim() || null,
    giftWrap: payload.giftWrap,
    shipping,
    subtotal: cart.subtotal,
    total: cart.subtotal + shipping,
    status: "confirmed",
    createdAt: new Date().toISOString(),
    items: cart.lines.map((line) => ({
      id: line.id,
      productSlug: line.slug,
      name: line.name,
      image: line.image,
      size: line.size,
      color: line.color,
      quantity: line.quantity,
      unitPrice: line.price,
    })),
  };

  try {
    const existing = readOrders();
    window.localStorage.setItem(
      ORDERS_STORAGE_KEY,
      JSON.stringify([order, ...existing].slice(0, 20)),
    );
  } catch {
    // ignore storage errors
  }

  return { ok: true, order };
}

export function getOrderByNumber(orderNumber: string): OrderRecord | null {
  return readOrders().find((o) => o.orderNumber === orderNumber) ?? null;
}
