export type ProductColor = {
  name: string;
  hex: string;
};

export type Product = {
  id: number;
  slug: string;
  name: string;
  nameLatin: string | null;
  subtitle: string | null;
  description: string;
  story: string | null;
  price: number;
  compareAtPrice: number | null;
  categorySlug: string;
  collectionSlug: string | null;
  audience: "women" | "men" | "unisex";
  images: string[];
  colors: ProductColor[];
  sizes: string[];
  material: string | null;
  care: string | null;
  badge: string | null;
  isFeatured: boolean;
  isNew: boolean;
  stock: number;
  sortOrder: number;
};

export type Category = {
  slug: string;
  title: string;
  titleLatin: string | null;
  tagline: string | null;
  description: string | null;
  image: string | null;
  sortOrder: number;
};

export type Collection = {
  slug: string;
  title: string;
  titleLatin: string | null;
  season: string | null;
  description: string | null;
  image: string;
  image2: string | null;
  sortOrder: number;
};

export type JournalPost = {
  slug: string;
  title: string;
  kicker: string | null;
  excerpt: string;
  body: { heading: string; text: string }[];
  image: string;
  readMinutes: number;
  sortOrder: number;
};

export type CartLine = {
  id: string;
  slug: string;
  name: string;
  nameLatin: string | null;
  subtitle: string | null;
  image: string | null;
  price: number;
  size: string | null;
  color: string | null;
  quantity: number;
  lineTotal: number;
};

export type CartSummary = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
};

export const EMPTY_CART: CartSummary = {
  lines: [],
  count: 0,
  subtotal: 0,
  shipping: 0,
  total: 0,
};

export type OrderItem = {
  id: string;
  productSlug: string;
  name: string;
  image: string | null;
  size: string | null;
  color: string | null;
  quantity: number;
  unitPrice: number;
};

export type OrderRecord = {
  orderNumber: string;
  fullName: string;
  phone: string;
  email: string | null;
  province: string;
  city: string;
  address: string;
  postalCode: string | null;
  note: string | null;
  giftWrap: boolean;
  shipping: number;
  subtotal: number;
  total: number;
  status: string;
  createdAt: string;
  items: OrderItem[];
};
