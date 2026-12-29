import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CartProvider } from "@/components/cart-context";
import { CartDrawer } from "@/components/cart-drawer";
import { ScrollToTop } from "@/components/scroll-to-top";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getCategories, getCollections } from "@/lib/store";
import AboutPage from "@/pages/About";
import CartPage from "@/pages/Cart";
import CheckoutPage from "@/pages/Checkout";
import CollectionPage from "@/pages/Collection";
import CollectionsPage from "@/pages/Collections";
import HomePage from "@/pages/Home";
import JournalPage from "@/pages/Journal";
import JournalPostPage from "@/pages/JournalPost";
import NotFoundPage from "@/pages/NotFound";
import OrderPage from "@/pages/Order";
import ProductPage from "@/pages/Product";
import ShopPage from "@/pages/Shop";

export default function App() {
  const categories = getCategories();
  const collections = getCollections();

  return (
    <CartProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ScrollToTop />
        <div className="min-h-screen bg-bone text-ink antialiased">
          <SiteHeader categories={categories} collections={collections} />
          <div className="h-24 md:h-28" aria-hidden />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/collections" element={<CollectionsPage />} />
              <Route path="/collections/:slug" element={<CollectionPage />} />
              <Route path="/product/:slug" element={<ProductPage />} />
              <Route path="/journal" element={<JournalPage />} />
              <Route path="/journal/:slug" element={<JournalPostPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/order/:orderNumber" element={<OrderPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <SiteFooter categories={categories} collections={collections} />
          <CartDrawer />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}
