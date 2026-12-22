import React, { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import FlowerCard from "../components/FlowerCard.jsx";

const CATEGORIES = [
  "All",
  "Roses",
  "Tulips",
  "Peonies",
  "Mixed Bouquets",
  "Luxury Bouquets",
  "Wedding Flowers",
  "Seasonal Flowers",
  "Gifts",
];

export default function Page2({
  t,
  products,
  favorites,
  onToggleFavorite,
  onAddToCart,
  isSupabaseConfigured,
}) {
  const [params, setParams] = useSearchParams();
  const initialCat = params.get("category") || "All";
  const [category, setCategory] = useState(initialCat);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    return products
      .filter((p) => (category === "All" ? true : p.category === category))
      .filter((p) =>
        `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) => {
        if (sortBy === "price-asc") return Number(a.price) - Number(b.price);
        if (sortBy === "price-desc") return Number(b.price) - Number(a.price);
        return Number(b.is_featured) - Number(a.is_featured);
      });
  }, [products, category, search, sortBy]);

  return (
    <section className="fm-section fm-section-sage">
      <div className="fm-container">
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <div>
            <h1 style={{ margin: 0 }}>{t.navCatalog}</h1>
            <small>
              Data source: {isSupabaseConfigured ? "Supabase Database" : "Local Demo Catalog"}
            </small>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <input
              className="fm-input"
              style={{ width: 240 }}
              placeholder="Search flowers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select className="fm-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "20px 0" }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={category === cat ? "fm-btn-primary" : "fm-btn-secondary"}
              style={{ padding: "8px 14px" }}
              onClick={() => {
                setCategory(cat);
                setParams(cat === "All" ? {} : { category: cat });
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="fm-grid-4">
          {filtered.map((product) => (
            <FlowerCard
              key={product.id}
              product={product}
              t={t}
              isFavorite={favorites.includes(product.id)}
              onToggleFavorite={onToggleFavorite}
              onAddToCart={onAddToCart}
              onSelectProduct={setSelected}
            />
          ))}
        </div>

        {selected && (
          <div className="fm-overlay" onClick={() => setSelected(null)}>
            <div className="fm-modal" onClick={(e) => e.stopPropagation()}>
              <img
                src={selected.image_url}
                alt={selected.name}
                style={{ width: "100%", height: 280, objectFit: "cover", borderRadius: 14 }}
              />
              <h2>{selected.name}</h2>
              <p>{selected.description}</p>
              <strong>{Number(selected.price).toLocaleString("en-US")} UZS</strong>
              <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                <button
                  className="fm-btn-primary"
                  onClick={() => {
                    onAddToCart(selected, 1);
                    setSelected(null);
                  }}
                >
                  {t.addToCart}
                </button>
                <button className="fm-btn-secondary" onClick={() => setSelected(null)}>Close</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}