import React from "react";
import { Link } from "react-router-dom";
import FlowerCard from "../components/FlowerCard.jsx";

export default function Page3({ t, products, favorites, onToggleFavorite, onAddToCart, isAuthenticated }) {
  const savedProducts = products.filter((p) => favorites.includes(p.id));

  return (
    <section className="fm-section fm-section-peach">
      <div className="fm-container">
        <h1>{t.navFavorites} ({savedProducts.length})</h1>
        <p>
          Sync mode: {isAuthenticated ? "Synced with Supabase Favorites" : "Saved in localStorage for guests"}
        </p>

        {savedProducts.length === 0 ? (
          <div className="fm-card" style={{ padding: 36, textAlign: "center" }}>
            <h2>No saved bouquets yet</h2>
            <p>Tap the heart icon on any arrangement in the catalog to keep it here.</p>
            <Link to="/catalog" className="fm-btn-primary" style={{ alignSelf: "center" }}>
              {t.shopNow}
            </Link>
          </div>
        ) : (
          <div className="fm-grid-4">
            {savedProducts.map((product) => (
              <FlowerCard
                key={product.id}
                product={product}
                t={t}
                isFavorite
                onToggleFavorite={onToggleFavorite}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}