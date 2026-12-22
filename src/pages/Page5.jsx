import React, { useMemo, useState } from "react";

const ORDER_STATUSES = [
  "New",
  "Confirmed",
  "Preparing",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

const EMPTY_PRODUCT = {
  name: "",
  description: "",
  price: 350000,
  category: "Roses",
  image_url: "https://images.floritta.uk/files/shop_products/612/img/img_6827.webp",
  is_featured: true,
  is_available: true,
};

export default function Page5({
  t,
  isAdmin,
  isSupabaseConfigured,
  supabase,
  products,
  setProducts,
  orders,
  setOrders,
  onOpenLogin,
  onLogout,
  onRetryTelegram,
  onToast,
}) {
  const [tab, setTab] = useState("dashboard");
  const [draft, setDraft] = useState(EMPTY_PRODUCT);
  const [editingId, setEditingId] = useState(null);
  const [uploading, setUploading] = useState(false);

  const revenue = useMemo(
    () => orders.filter((o) => o.status !== "Cancelled").reduce((s, o) => s + Number(o.total_price || 0), 0),
    [orders]
  );

  const uniqueCustomers = useMemo(
    () => new Set(orders.map((o) => o.customer_phone)).size,
    [orders]
  );

  if (!isAdmin) {
    return (
      <section className="fm-section fm-section-plum" style={{ minHeight: "70vh" }}>
        <div className="fm-container" style={{ maxWidth: 520, textAlign: "center" }}>
          <h1>{t.navAdmin}</h1>
          <p>Administrator access is required. Demo credentials: salom / 0000.</p>
          <button className="fm-btn-primary" onClick={onOpenLogin}>{t.login}</button>
        </div>
      </section>
    );
  }

  const handleImageUpload = async (file) => {
    if (!file) return;
    if (!supabase) {
      const localUrl = URL.createObjectURL(file);
      setDraft((d) => ({ ...d, image_url: localUrl }));
      onToast("Local preview image attached (demo mode)");
      return;
    }
    setUploading(true);
    try {
      const ext = file.name.split(".").pop() || "jpg";
      const path = `bouquets/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error } = await supabase.storage.from("flower-images").upload(path, file);
      if (error) throw error;
      const { data } = supabase.storage.from("flower-images").getPublicUrl(path);
      setDraft((d) => ({ ...d, image_url: data.publicUrl }));
      onToast("Uploaded to Supabase Storage");
    } catch (err) {
      onToast(`Upload failed: ${err.message}`);
    } finally {
      setUploading(false);
    }
  };

  const saveProduct = async (e) => {
    e.preventDefault();
    const payload = { ...draft, price: Number(draft.price) };

    if (editingId) {
      if (supabase) {
        const { error } = await supabase.from("products").update(payload).eq("id", editingId);
        if (error) return onToast(error.message);
      }
      setProducts((prev) => prev.map((p) => (p.id === editingId ? { ...p, ...payload } : p)));
      setEditingId(null);
      setDraft(EMPTY_PRODUCT);
      setTab("products");
      onToast("Product updated");
      return;
    }

    let created = { ...payload, id: `prod-${Date.now()}`, sold_count: 0 };
    if (supabase) {
      const { data, error } = await supabase.from("products").insert(payload).select().single();
      if (error) return onToast(error.message);
      created = data;
    }
    setProducts((prev) => [created, ...prev]);
    setDraft(EMPTY_PRODUCT);
    setTab("products");
    onToast("Product added");
  };

  const deleteProduct = async (id) => {
    if (supabase) {
      const { error } = await supabase.from("products").delete().eq("id", id);
      if (error) return onToast(error.message);
    }
    setProducts((prev) => prev.filter((p) => p.id !== id));
    onToast("Product deleted");
  };

  const updateOrderStatus = async (orderId, status) => {
    if (supabase) {
      const { error } = await supabase.from("orders").update({ status }).eq("id", orderId);
      if (error) return onToast(error.message);
    }
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    onToast(`Order status: ${status}`);
  };

  const sidebarItems = [
    ["dashboard", "Dashboard"],
    ["products", "Products"],
    ["add", "Add Product"],
    ["orders", "Orders"],
    ["customers", "Customers"],
    ["statistics", "Statistics"],
    ["settings", "Settings"],
  ];

  return (
    <div className="fm-admin-layout">
      <aside className="fm-admin-sidebar">
        <h2 style={{ margin: "0 0 12px" }}>Atelier Admin</h2>
        {sidebarItems.map(([key, label]) => (
          <button
            key={key}
            className={`fm-admin-nav-btn ${tab === key ? "active" : ""}`}
            onClick={() => {
              if (key === "add") setEditingId(null);
              setTab(key);
            }}
          >
            {label}
          </button>
        ))}
        <button className="fm-admin-nav-btn" style={{ marginTop: "auto" }} onClick={onLogout}>
          {t.logout}
        </button>
      </aside>

      <div className="fm-section fm-section-sage" style={{ flex: 1 }}>
        <div className="fm-container">
          {(tab === "dashboard" || tab === "statistics") && (
            <>
              <h1>{tab === "dashboard" ? "Admin Dashboard" : "Statistics"}</h1>
              <div className="fm-grid-4" style={{ marginBottom: 24 }}>
                <div className="fm-card" style={{ padding: 18 }}>
                  <small>Total Products</small>
                  <strong style={{ fontSize: "1.7rem" }}>{products.length}</strong>
                </div>
                <div className="fm-card" style={{ padding: 18 }}>
                  <small>Total Orders</small>
                  <strong style={{ fontSize: "1.7rem" }}>{orders.length}</strong>
                </div>
                <div className="fm-card" style={{ padding: 18 }}>
                  <small>Total Customers</small>
                  <strong style={{ fontSize: "1.7rem" }}>{uniqueCustomers}</strong>
                </div>
                <div className="fm-card" style={{ padding: 18 }}>
                  <small>Total Revenue</small>
                  <strong style={{ fontSize: "1.4rem" }}>{revenue.toLocaleString("en-US")} UZS</strong>
                </div>
              </div>

              <div className="fm-card" style={{ padding: 20 }}>
                <h3 style={{ marginTop: 0 }}>Monthly & Best-Seller Snapshot</h3>
                {[...products]
                  .sort((a, b) => (b.sold_count || 0) - (a.sold_count || 0))
                  .slice(0, 5)
                  .map((p) => {
                    const widthPct = Math.min(100, Math.max(18, (p.sold_count || 10) * 1.6));
                    return (
                      <div key={p.id} style={{ marginBottom: 12 }}>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span>{p.name}</span>
                          <strong>{p.sold_count || 0} sold</strong>
                        </div>
                        <div style={{ backgroundColor: "var(--chocolate)", borderRadius: 8, overflow: "hidden" }}>
                          <div
                            style={{
                              width: `${widthPct}%`,
                              height: 12,
                              backgroundColor: "var(--coral)",
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>
            </>
          )}

          {tab === "products" && (
            <>
              <h1>Products</h1>
              <div className="fm-table-wrap">
                <table className="fm-table">
                  <thead>
                    <tr>
                      <th>Photo</th>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id}>
                        <td>
                          <img src={p.image_url} alt={p.name} style={{ width: 52, height: 52, objectFit: "cover", borderRadius: 8 }} />
                        </td>
                        <td>{p.name}</td>
                        <td>{p.category}</td>
                        <td>{Number(p.price).toLocaleString("en-US")} UZS</td>
                        <td>{p.is_available ? "Available" : "Hidden"}</td>
                        <td style={{ display: "flex", gap: 6 }}>
                          <button
                            className="fm-btn-secondary"
                            style={{ padding: "6px 10px" }}
                            onClick={() => {
                              setEditingId(p.id);
                              setDraft(p);
                              setTab("add");
                            }}
                          >
                            Edit
                          </button>
                          <button className="fm-icon-btn" onClick={() => deleteProduct(p.id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {tab === "add" && (
            <div className="fm-card" style={{ padding: 24, maxWidth: 680 }}>
              <h1 style={{ marginTop: 0 }}>{editingId ? "Edit Product" : "Add Product"}</h1>
              <form onSubmit={saveProduct} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <input
                  className="fm-input"
                  required
                  placeholder="Product name"
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                />
                <textarea
                  className="fm-input"
                  rows={3}
                  required
                  placeholder="Description"
                  value={draft.description}
                  onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                />
                <div className="fm-grid-2">
                  <input
                    className="fm-input"
                    type="number"
                    required
                    value={draft.price}
                    onChange={(e) => setDraft({ ...draft, price: e.target.value })}
                  />
                  <select
                    className="fm-input"
                    value={draft.category}
                    onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                  >
                    <option>Roses</option>
                    <option>Tulips</option>
                    <option>Peonies</option>
                    <option>Mixed Bouquets</option>
                    <option>Luxury Bouquets</option>
                    <option>Wedding Flowers</option>
                    <option>Seasonal Flowers</option>
                    <option>Gifts</option>
                  </select>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e.target.files?.[0])}
                />
                <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <input
                    type="checkbox"
                    checked={draft.is_featured}
                    onChange={(e) => setDraft({ ...draft, is_featured: e.target.checked })}
                  />
                  Featured product
                </label>
                <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <input
                    type="checkbox"
                    checked={draft.is_available}
                    onChange={(e) => setDraft({ ...draft, is_available: e.target.checked })}
                  />
                  Available for sale
                </label>
                <button className="fm-btn-primary" type="submit" disabled={uploading}>
                  {uploading ? "Uploading..." : editingId ? "Save Changes" : "Create Product"}
                </button>
              </form>
            </div>
          )}

          {tab === "orders" && (
            <>
              <h1>Orders</h1>
              <div className="fm-table-wrap">
                <table className="fm-table">
                  <thead>
                    <tr>
                      <th>Order #</th>
                      <th>Customer</th>
                      <th>Items</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Telegram</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => (
                      <tr key={o.id}>
                        <td>#{o.order_number}</td>
                        <td>{o.customer_name} ({o.customer_phone})</td>
                        <td>{(o.items || []).map((i) => `${i.product_name} ×${i.quantity}`).join(", ")}</td>
                        <td>{Number(o.total_price).toLocaleString("en-US")} UZS</td>
                        <td>
                          <select
                            className="fm-select"
                            value={o.status}
                            onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                          >
                            {ORDER_STATUSES.map((st) => (
                              <option key={st} value={st}>{st}</option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <span>{o.telegram_status || "pending"}</span>
                          {o.telegram_status !== "sent" && (
                            <button
                              className="fm-btn-secondary"
                              style={{ marginLeft: 8, padding: "4px 8px" }}
                              onClick={() => onRetryTelegram(o)}
                            >
                              Retry
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {tab === "customers" && (
            <>
              <h1>Customers</h1>
              <div className="fm-table-wrap">
                <table className="fm-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Phone</th>
                      <th>Address</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => (
                      <tr key={o.id}>
                        <td>{o.customer_name}</td>
                        <td>{o.customer_phone}</td>
                        <td>{o.delivery_address}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {tab === "settings" && (
            <div className="fm-card" style={{ padding: 22 }}>
              <h1 style={{ marginTop: 0 }}>Settings</h1>
              <p>Supabase connected: <strong>{isSupabaseConfigured ? "Yes" : "Demo Mode"}</strong></p>
              <p>Telegram Bot: <strong>@floristicmagazin_bot</strong> (Admin Chat ID: 1838847684)</p>
              <p>Secrets (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_ADMIN_CHAT_ID`) stay exclusively inside Edge Function `send-telegram-order`.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}