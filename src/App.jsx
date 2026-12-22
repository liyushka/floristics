import React, { useEffect, useMemo, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { createClient } from "@supabase/supabase-js";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Page1 from "./pages/Page1.jsx";
import Page2 from "./pages/Page2.jsx";
import Page3 from "./pages/Page3.jsx";
import Page4 from "./pages/Page4.jsx";
import Page5 from "./pages/Page5.jsx";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export const supabase = isSupabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

export const FALLBACK_FLOWER_PHOTO =
  "https://images.pexels.com/photos/7473645/pexels-photo-7473645.jpeg";

export const PIN_MEDIA = [
  "https://i.pinimg.com/736x/ab/3c/56/ab3c56abfc26612da1af6b2b167bcc1a.jpg",
  "https://i.pinimg.com/1200x/be/8d/d6/be8dd609609685c6c0bc3a8d756e0e4f.jpg",
  "https://i.pinimg.com/736x/57/25/9e/57259edfbf35c00882c9d8470a624024.jpg",
  "https://i.pinimg.com/736x/ac/39/07/ac390772bb2747750d36ed10e25b970c.jpg",
  "https://i.pinimg.com/1200x/05/63/92/0563926c2abad269be041400bf542d48.jpg",
  "https://i.pinimg.com/1200x/a4/c4/6a/a4c46aa1dee01d9857a329cb638807c9.jpg",
  "https://i.pinimg.com/736x/18/91/a2/1891a225b75b269a848ada952a3dc9c6.jpg",
  "https://i.pinimg.com/1200x/39/80/77/398077d463a328a134447f0b2ccdd80e.jpg",
  "https://i.pinimg.com/736x/a6/e3/fb/a6e3fb17a508eb430558e9d39d3caaf9.jpg",
  "https://i.pinimg.com/736x/ad/ce/0c/adce0c8c82d98eca203514128edf7b09.jpg",
  "https://images.floritta.uk/files/shop_products/612/img/img_6827.webp",
  "https://images.pexels.com/photos/11671664/pexels-photo-11671664.png?auto=compress&w=1260&h=750&dpr=1",
  "https://images.floritta.uk/files/shop_products/648/img/img_8373.webp",
];

export const DEMO_PRODUCTS = [
  {
    id: "prod-1",
    name: "Velvet Blush Peonies",
    description: "Lush hand-tied peonies wrapped in botanical linen with silk ribbon.",
    price: 480000,
    image_url: "https://i.pinimg.com/736x/ab/3c/56/ab3c56abfc26612da1af6b2b167bcc1a.jpg",
    category: "Peonies",
    is_featured: true,
    is_available: true,
    sold_count: 42,
  },
  {
    id: "prod-2",
    name: "Rosewood Atelier Roses",
    description: "25 long-stem roses arranged in a structured studio wrap.",
    price: 560000,
    image_url: "https://i.pinimg.com/1200x/be/8d/d6/be8dd609609685c6c0bc3a8d756e0e4f.jpg",
    category: "Roses",
    is_featured: true,
    is_available: true,
    sold_count: 58,
  },
  {
    id: "prod-3",
    name: "Spring Tulip Edit",
    description: "Fresh multi-tone tulips with botanical stems for sunlit interiors.",
    price: 290000,
    image_url: "https://i.pinimg.com/736x/57/25/9e/57259edfbf35c00882c9d8470a624024.jpg",
    category: "Tulips",
    is_featured: true,
    is_available: true,
    sold_count: 37,
  },
  {
    id: "prod-4",
    name: "Rose & Berry Meadow",
    description: "Editorial mixed bouquet blending dusty rose and seasonal stems.",
    price: 390000,
    image_url: "https://i.pinimg.com/736x/ac/39/07/ac390772bb2747750d36ed10e25b970c.jpg",
    category: "Mixed Bouquets",
    is_featured: false,
    is_available: true,
    sold_count: 29,
  },
  {
    id: "prod-5",
    name: "Grand Imperial Crown",
    description: "Signature luxury arrangement for milestones and evening dinners.",
    price: 1250000,
    image_url: "https://i.pinimg.com/1200x/05/63/92/0563926c2abad269be041400bf542d48.jpg",
    category: "Luxury Bouquets",
    is_featured: true,
    is_available: true,
    sold_count: 14,
  },
  {
    id: "prod-6",
    name: "Bridal Garden Whisper",
    description: "Sculpted wedding bouquet with blush garden roses and airy greens.",
    price: 640000,
    image_url: "https://i.pinimg.com/1200x/a4/c4/6a/a4c46aa1dee01d9857a329cb638807c9.jpg",
    category: "Wedding Flowers",
    is_featured: false,
    is_available: true,
    sold_count: 19,
  },
  {
    id: "prod-7",
    name: "Seasonal Studio Wrap",
    description: "Curated seasonal stems conditioned for long vase life.",
    price: 340000,
    image_url: "https://i.pinimg.com/736x/18/91/a2/1891a225b75b269a848ada952a3dc9c6.jpg",
    category: "Seasonal Flowers",
    is_featured: false,
    is_available: true,
    sold_count: 25,
  },
  {
    id: "prod-8",
    name: "Boutique Hatbox & Card",
    description: "Gift arrangement with roses, ribbon finish, and wax-sealed note.",
    price: 510000,
    image_url: "https://i.pinimg.com/1200x/39/80/77/398077d463a328a134447f0b2ccdd80e.jpg",
    category: "Gifts",
    is_featured: false,
    is_available: true,
    sold_count: 33,
  },
];

const DEMO_ORDERS = [
  {
    id: "ord-demo-1",
    order_number: "FM-261222-A104",
    customer_name: "Madina Karimova",
    customer_phone: "+998 90 123 45 67",
    delivery_address: "Tashkent, Shayxontoxur, Navoiy 14",
    delivery_date: "2026-12-23",
    delivery_time: "12:00 - 14:00",
    delivery_method: "courier",
    payment_method: "card_on_delivery",
    payment_status: "Unpaid (On Delivery)",
    total_price: 560000,
    status: "Confirmed",
    customer_comment: "Include handwritten birthday card",
    created_at: "2026-12-22T10:15:00Z",
    items: [{ product_name: "Rosewood Atelier Roses", quantity: 1, price: 560000 }],
    telegram_status: "sent",
  },
];

export const TRANSLATIONS = {
  EN: {
    brand: "FLORISTIC MAGAZIN",
    navHome: "Home",
    navCatalog: "Catalog",
    navFavorites: "Favorites",
    navAbout: "About & Delivery",
    navAdmin: "Admin",
    heroTitle: "Flowers make every moment special",
    heroDesc: "Architectural bouquets, seasonal stems, and same-day Tashkent delivery crafted in our botanical studio.",
    shopNow: "Shop Now",
    exploreCollections: "Explore Collections",
    login: "Admin Login",
    logout: "Logout",
    cartTitle: "Shopping Cart",
    checkout: "Place Order",
    emptyCart: "Your cart is currently empty.",
    subtotal: "Subtotal",
    deliveryFee: "Delivery",
    total: "Total",
    addToCart: "Add to Cart",
    details: "Details",
    inStock: "Available",
    outOfStock: "Sold Out",
  },
  RU: {
    brand: "FLORISTIC MAGAZIN",
    navHome: "Главная",
    navCatalog: "Каталог",
    navFavorites: "Избранное",
    navAbout: "О нас и доставка",
    navAdmin: "Админ",
    heroTitle: "Flowers make every moment special",
    heroDesc: "Авторские букеты, сезонные цветы и бережная доставка по Ташкенту из нашего ботанического ателье.",
    shopNow: "Купить сейчас",
    exploreCollections: "Коллекции",
    login: "Вход",
    logout: "Выйти",
    cartTitle: "Корзина",
    checkout: "Оформить заказ",
    emptyCart: "Корзина пока пуста.",
    subtotal: "Подытог",
    deliveryFee: "Доставка",
    total: "Итого",
    addToCart: "В корзину",
    details: "Подробнее",
    inStock: "В наличии",
    outOfStock: "Нет в наличии",
  },
  UZ: {
    brand: "FLORISTIC MAGAZIN",
    navHome: "Bosh sahifa",
    navCatalog: "Katalog",
    navFavorites: "Sevimlilar",
    navAbout: "Biz haqimizda",
    navAdmin: "Admin",
    heroTitle: "Flowers make every moment special",
    heroDesc: "Botanik studiyamizda yaratilgan nafis guldastalar va Toshkent bo‘ylab tezkor yetkazib berish.",
    shopNow: "Xarid qilish",
    exploreCollections: "To‘plamlar",
    login: "Kirish",
    logout: "Chiqish",
    cartTitle: "Savatcha",
    checkout: "Buyurtma berish",
    emptyCart: "Savatcha hozircha bo‘sh.",
    subtotal: "Oraliq jami",
    deliveryFee: "Yetkazib berish",
    total: "Jami",
    addToCart: "Savatchaga",
    details: "Batafsil",
    inStock: "Mavjud",
    outOfStock: "Tugagan",
  },
};

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem("fm_lang") || "EN");
  const [theme, setTheme] = useState(() => localStorage.getItem("fm_theme") || "light");
  const [products, setProducts] = useState(DEMO_PRODUCTS);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("fm_favorites") || "[]");
    } catch {
      return [];
    }
  });
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("fm_cart") || "[]");
    } catch {
      return [];
    }
  });
  const [orders, setOrders] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("fm_orders") || "null");
      return Array.isArray(saved) && saved.length ? saved : DEMO_ORDERS;
    } catch {
      return DEMO_ORDERS;
    }
  });
  const [session, setSession] = useState(null);
  const [demoAdmin, setDemoAdmin] = useState(() => localStorage.getItem("fm_demo_admin") === "true");
  const [cartOpen, setCartOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: "", password: "", email: "" });
  const [toast, setToast] = useState("");
  const [submittingOrder, setSubmittingOrder] = useState(false);
  const [lastOrderConfirmation, setLastOrderConfirmation] = useState(null);
  const [checkoutForm, setCheckoutForm] = useState({
    customer_name: "",
    customer_phone: "",
    delivery_address: "",
    delivery_date: "2026-12-23",
    delivery_time: "14:00 - 16:00",
    delivery_method: "courier",
    payment_method: "cash",
    customer_comment: "",
  });

  const t = TRANSLATIONS[lang] || TRANSLATIONS.EN;
  const isAdmin = Boolean(session?.user) || demoAdmin;

  const showToast = (msg) => {
    setToast(msg);
    window.clearTimeout(window.__fmToastTimer);
    window.__fmToastTimer = window.setTimeout(() => setToast(""), 3200);
  };

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("fm_theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("fm_lang", lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem("fm_favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("fm_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("fm_orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_ev, s) => setSession(s));
    fetchSupabaseProducts();
    return () => sub.subscription.unsubscribe();
  }, []);

  const fetchSupabaseProducts = async () => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && Array.isArray(data) && data.length > 0) {
      setProducts(data);
    }
  };

  const toggleFavorite = async (productId) => {
    const exists = favorites.includes(productId);
    const next = exists ? favorites.filter((id) => id !== productId) : [...favorites, productId];
    setFavorites(next);
    showToast(exists ? "Removed from favorites" : "Saved to favorites");

    if (supabase && session?.user) {
      if (exists) {
        await supabase.from("favorites").delete().eq("user_id", session.user.id).eq("product_id", productId);
      } else {
        await supabase.from("favorites").upsert({ user_id: session.user.id, product_id: productId });
      }
    }
  };

  const addToCart = (product, qty = 1) => {
    if (!product.is_available) return;
    setCart((prev) => {
      const idx = prev.findIndex((item) => item.id === product.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + qty };
        return copy;
      }
      return [...prev, { ...product, quantity: qty }];
    });
    showToast(`Added: ${product.name}`);
  };

  const updateCartQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0),
    [cart]
  );

  const deliveryFee = useMemo(() => {
    if (cart.length === 0) return 0;
    if (checkoutForm.delivery_method === "express") return 65000;
    if (checkoutForm.delivery_method === "pickup") return 0;
    return subtotal >= 500000 ? 0 : 35000;
  }, [cart.length, checkoutForm.delivery_method, subtotal]);

  const finalTotal = subtotal + deliveryFee;

  const triggerTelegramEdgeFunction = async (orderId) => {
    if (!supabase) return "demo_queued";
    const { data, error } = await supabase.functions.invoke("send-telegram-order", {
      body: { order_id: orderId },
    });
    if (error || !data?.ok) return "failed";
    return "sent";
  };

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    if (submittingOrder || cart.length === 0) return;
    setSubmittingOrder(true);
    setLastOrderConfirmation(null);

    try {
      let orderId = `local-${Date.now()}`;
      let orderNumber = `FM-DEMO-${Math.floor(100000 + Math.random() * 900000)}`;
      let computedTotal = finalTotal;
      let tgStatus = "demo_local";

      if (supabase) {
        const payloadItems = cart.map((item) => ({
          product_id: item.id,
          quantity: item.quantity,
        }));
        const { data, error } = await supabase.rpc("create_order_secure", {
          p_customer_name: checkoutForm.customer_name,
          p_customer_phone: checkoutForm.customer_phone,
          p_delivery_address: checkoutForm.delivery_address,
          p_delivery_date: checkoutForm.delivery_date,
          p_delivery_time: checkoutForm.delivery_time,
          p_delivery_method: checkoutForm.delivery_method,
          p_payment_method: checkoutForm.payment_method,
          p_customer_comment: checkoutForm.customer_comment,
          p_items: payloadItems,
        });

        if (error) throw error;
        const row = Array.isArray(data) ? data[0] : data;
        orderId = row.order_id;
        orderNumber = row.order_number;
        computedTotal = Number(row.total_price);
        tgStatus = await triggerTelegramEdgeFunction(orderId);
      }

      const newOrder = {
        id: orderId,
        order_number: orderNumber,
        ...checkoutForm,
        payment_status: "Unpaid (On Delivery)",
        total_price: computedTotal,
        status: "New",
        created_at: new Date().toISOString(),
        items: cart.map((i) => ({ product_name: i.name, quantity: i.quantity, price: i.price })),
        telegram_status: tgStatus,
      };

      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      setLastOrderConfirmation(newOrder);
      showToast(`Order #${orderNumber} saved`);
    } catch (err) {
      showToast(`Checkout error: ${err.message || "Please verify fields"}`);
    } finally {
      setSubmittingOrder(false);
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (supabase && loginForm.email && loginForm.password) {
      const { error } = await supabase.auth.signInWithPassword({
        email: loginForm.email,
        password: loginForm.password,
      });
      if (error) {
        showToast(error.message);
        return;
      }
      setLoginModalOpen(false);
      showToast("Signed in with Supabase Auth");
      return;
    }

    if (loginForm.username === "salom" && loginForm.password === "0000") {
      setDemoAdmin(true);
      localStorage.setItem("fm_demo_admin", "true");
      setLoginModalOpen(false);
      showToast("Demo Admin mode unlocked");
    } else {
      showToast("Invalid demo credentials (salom / 0000)");
    }
  };

  const handleLogout = async () => {
    if (supabase && session) {
      await supabase.auth.signOut();
    }
    setDemoAdmin(false);
    localStorage.removeItem("fm_demo_admin");
    showToast("Logged out");
  };

  return (
    <div className="fm-shell">
      <Header
        t={t}
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
        favoritesCount={favorites.length}
        cartCount={cart.reduce((s, i) => s + i.quantity, 0)}
        onOpenCart={() => setCartOpen(true)}
        onOpenLogin={() => setLoginModalOpen(true)}
        isAdmin={isAdmin}
        onLogout={handleLogout}
      />

      <main className="fm-main">
        <Routes>
          <Route
            path="/"
            element={
              <Page1
                t={t}
                products={products}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
                onAddToCart={addToCart}
                onToast={showToast}
              />
            }
          />
          <Route
            path="/catalog"
            element={
              <Page2
                t={t}
                products={products}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
                onAddToCart={addToCart}
                isSupabaseConfigured={isSupabaseConfigured}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <Page3
                t={t}
                products={products}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
                onAddToCart={addToCart}
                isAuthenticated={Boolean(session?.user)}
              />
            }
          />
          <Route path="/about" element={<Page4 t={t} onToast={showToast} />} />
          <Route
            path="/admin"
            element={
              <Page5
                t={t}
                isAdmin={isAdmin}
                isSupabaseConfigured={isSupabaseConfigured}
                supabase={supabase}
                products={products}
                setProducts={setProducts}
                orders={orders}
                setOrders={setOrders}
                onOpenLogin={() => setLoginModalOpen(true)}
                onLogout={handleLogout}
                onRetryTelegram={async (order) => {
                  const status = await triggerTelegramEdgeFunction(order.id);
                  setOrders((prev) =>
                    prev.map((o) => (o.id === order.id ? { ...o, telegram_status: status } : o))
                  );
                  showToast(`Telegram status: ${status}`);
                }}
                onToast={showToast}
              />
            }
          />
        </Routes>
      </main>

      <Footer t={t} onToast={showToast} />

      {cartOpen && (
        <div className="fm-overlay" onClick={() => setCartOpen(false)}>
          <aside className="fm-drawer" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ margin: 0 }}>{t.cartTitle}</h2>
              <button className="fm-icon-btn" onClick={() => setCartOpen(false)}>✕</button>
            </div>

            {cart.length === 0 ? (
              <p>{t.emptyCart}</p>
            ) : (
              <>
                {cart.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: "flex",
                      gap: 12,
                      alignItems: "center",
                      backgroundColor: "var(--bg-surface)",
                      padding: 10,
                      borderRadius: 12,
                      border: "1px solid var(--border-color)",
                    }}
                  >
                    <img
                      src={item.image_url}
                      alt={item.name}
                      style={{ width: 62, height: 62, objectFit: "cover", borderRadius: 8 }}
                      onError={(e) => {
                        if (e.currentTarget.src !== FALLBACK_FLOWER_PHOTO) {
                          e.currentTarget.src = FALLBACK_FLOWER_PHOTO;
                        }
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <strong>{item.name}</strong>
                      <div>{Number(item.price).toLocaleString("en-US")} UZS</div>
                      <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                        <button className="fm-icon-btn" onClick={() => updateCartQty(item.id, -1)}>-</button>
                        <span>{item.quantity}</span>
                        <button className="fm-icon-btn" onClick={() => updateCartQty(item.id, 1)}>+</button>
                        <button className="fm-icon-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                      </div>
                    </div>
                  </div>
                ))}

                <form onSubmit={handleCheckoutSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <input
                    className="fm-input"
                    required
                    placeholder="Full name"
                    value={checkoutForm.customer_name}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, customer_name: e.target.value })}
                  />
                  <input
                    className="fm-input"
                    required
                    placeholder="Phone (+998 ...)"
                    value={checkoutForm.customer_phone}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, customer_phone: e.target.value })}
                  />
                  <input
                    className="fm-input"
                    required
                    placeholder="Delivery address"
                    value={checkoutForm.delivery_address}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, delivery_address: e.target.value })}
                  />
                  <div className="fm-grid-2">
                    <input
                      type="date"
                      className="fm-input"
                      required
                      value={checkoutForm.delivery_date}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, delivery_date: e.target.value })}
                    />
                    <input
                      className="fm-input"
                      required
                      placeholder="14:00 - 16:00"
                      value={checkoutForm.delivery_time}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, delivery_time: e.target.value })}
                    />
                  </div>
                  <select
                    className="fm-input"
                    value={checkoutForm.delivery_method}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, delivery_method: e.target.value })}
                  >
                    <option value="courier">Courier Delivery (Free 500k+ UZS)</option>
                    <option value="express">Express Delivery (65,000 UZS)</option>
                    <option value="pickup">Boutique Pickup (Free)</option>
                  </select>
                  <select
                    className="fm-input"
                    value={checkoutForm.payment_method}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, payment_method: e.target.value })}
                  >
                    <option value="cash">Cash on Delivery</option>
                    <option value="card_on_delivery">Card / Terminal on Delivery</option>
                  </select>
                  <textarea
                    className="fm-input"
                    rows={2}
                    placeholder="Card message or comment"
                    value={checkoutForm.customer_comment}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, customer_comment: e.target.value })}
                  />

                  <div>{t.subtotal}: {subtotal.toLocaleString("en-US")} UZS</div>
                  <div>{t.deliveryFee}: {deliveryFee.toLocaleString("en-US")} UZS</div>
                  <strong>{t.total}: {finalTotal.toLocaleString("en-US")} UZS</strong>

                  <button className="fm-btn-primary" type="submit" disabled={submittingOrder}>
                    {submittingOrder ? "Saving..." : t.checkout}
                  </button>
                </form>
              </>
            )}

            {lastOrderConfirmation && (
              <div
                style={{
                  backgroundColor: "var(--accent-sage)",
                  color: "var(--text-primary)",
                  padding: 14,
                  borderRadius: 12,
                  border: "1px solid var(--border-color)",
                }}
              >
                <strong>Order #{lastOrderConfirmation.order_number} Confirmed</strong>
                <div>Total: {Number(lastOrderConfirmation.total_price).toLocaleString("en-US")} UZS</div>
                <div>Telegram: {lastOrderConfirmation.telegram_status}</div>
              </div>
            )}
          </aside>
        </div>
      )}

      {loginModalOpen && (
        <div className="fm-overlay" onClick={() => setLoginModalOpen(false)}>
          <div className="fm-modal" onClick={(e) => e.stopPropagation()}>
            <h2>{t.login}</h2>
            <p>Demo mode: <strong>salom</strong> / <strong>0000</strong>. Production: Supabase Auth email & password.</p>
            <form onSubmit={handleLoginSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <input
                className="fm-input"
                placeholder="Supabase Admin Email (optional in demo)"
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
              />
              <input
                className="fm-input"
                placeholder="Demo Username (salom)"
                value={loginForm.username}
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
              />
              <input
                className="fm-input"
                type="password"
                required
                placeholder="Password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
              />
              <div style={{ display: "flex", gap: 10 }}>
                <button className="fm-btn-primary" type="submit">Sign In</button>
                <button className="fm-btn-secondary" type="button" onClick={() => setLoginModalOpen(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toast && <div className="fm-toast">{toast}</div>}
    </div>
  );
}