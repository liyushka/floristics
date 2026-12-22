import React from "react";
import { Link } from "react-router-dom";
import FlowerCard from "../components/FlowerCard.jsx";
import { FALLBACK_FLOWER_PHOTO, PIN_MEDIA } from "../App.jsx";

const CATEGORIES = [
  "Roses",
  "Tulips",
  "Peonies",
  "Mixed Bouquets",
  "Luxury Bouquets",
  "Wedding Flowers",
  "Seasonal Flowers",
  "Gifts",
];

const HERO_PHOTO =
  "https://i.pinimg.com/736x/47/22/03/472203a07303c7d1d483b5b964decb70.jpg";

export default function Page1({
  t,
  products,
  favorites,
  onToggleFavorite,
  onAddToCart,
  onToast,
}) {
  const bestSellers = [...products]
    .sort((a, b) => (b.sold_count || 0) - (a.sold_count || 0))
    .slice(0, 4);
  const featured = products.filter((p) => p.is_featured).slice(0, 4);
  const arrivals = products.slice(0, 4);

  return (
    <div>
      <section className="fm-section fm-section-green">
        <div className="fm-container fm-hero-grid">
          <div>
            <small
              style={{
                fontWeight: 800,
                letterSpacing: "0.14em",
                color: "var(--text-secondary)",
              }}
            >
              {t.brand} · TASHKENT
            </small>
            <h1 className="fm-hero-title">{t.heroTitle}</h1>
            <p style={{ fontSize: "1rem", maxWidth: 520, margin: 0 }}>
              {t.heroDesc}
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 18 }}>
              <Link to="/catalog" className="fm-btn-primary">
                {t.shopNow}
              </Link>
              <a href="#collections" className="fm-btn-secondary">
                {t.exploreCollections}
              </a>
            </div>
            <div className="fm-hero-metrics">
              <div className="fm-metric-box">
                <strong>90 min</strong>
                <span>Express delivery</span>
              </div>
              <div className="fm-metric-box">
                <strong>500k+ UZS</strong>
                <span>Free courier</span>
              </div>
              <div className="fm-metric-box">
                <strong>Live TG</strong>
                <span>Order tracking</span>
              </div>
            </div>
          </div>

          <img
            src={HERO_PHOTO}
            alt="Signature FLORISTIC MAGAZIN bouquet"
            className="fm-hero-photo"
            onError={(e) => {
              if (e.currentTarget.src !== FALLBACK_FLOWER_PHOTO) {
                e.currentTarget.src = FALLBACK_FLOWER_PHOTO;
              }
            }}
          />
        </div>
      </section>

      <section id="collections" className="fm-section fm-section-peach">
        <div className="fm-container">
          <div className="fm-section-head">
            <h2>Categories & Seasonal Collections</h2>
            <Link to="/catalog" style={{ fontWeight: 700, textDecoration: "underline" }}>
              All bouquets →
            </Link>
          </div>
          <div className="fm-grid-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat}
                to={`/catalog?category=${encodeURIComponent(cat)}`}
                className="fm-card fm-cat-card"
              >
                <strong>{cat}</strong>
                <small>Studio stems →</small>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="fm-section fm-section-sage">
        <div className="fm-container">
          <div className="fm-section-head">
            <h2>Best-Selling Bouquets</h2>
            <Link to="/catalog" style={{ fontWeight: 700, textDecoration: "underline" }}>
              Open catalog →
            </Link>
          </div>
          <div className="fm-grid-4">
            {bestSellers.map((p) => (
              <FlowerCard
                key={p.id}
                product={p}
                t={t}
                isFavorite={favorites.includes(p.id)}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="fm-section fm-section-yellow">
        <div className="fm-container">
          <div className="fm-section-head">
            <h2>Featured & New Arrivals</h2>
          </div>
          <div className="fm-grid-4">
            {(featured.length ? featured : arrivals).map((p) => (
              <FlowerCard
                key={p.id}
                product={p}
                t={t}
                isFavorite={favorites.includes(p.id)}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="fm-section fm-section-pink">
        <div className="fm-container fm-grid-3">
          <div className="fm-card" style={{ padding: 20 }}>
            <h3 style={{ margin: "0 0 6px" }}>Why Choose Us</h3>
            <p style={{ margin: 0 }}>
              Direct farm imports, cold-chain hydration, and live Telegram order updates.
            </p>
          </div>
          <div className="fm-card" style={{ padding: 20 }}>
            <h3 style={{ margin: "0 0 6px" }}>Promo Offer</h3>
            <p style={{ margin: 0 }}>
              Complimentary courier delivery across Tashkent on orders from 500,000 UZS.
            </p>
          </div>
          <div className="fm-card" style={{ padding: 20 }}>
            <h3 style={{ margin: "0 0 6px" }}>Customer Reviews</h3>
            <p style={{ margin: 0 }}>
              “The peony wrap arrived fresh at 10 AM and looked straight from a magazine.” — Aziza R.
            </p>
          </div>
        </div>
      </section>

      <section className="fm-section fm-section-berry">
        <div className="fm-container">
          <div className="fm-section-head">
            <h2>Atelier Gallery</h2>
            <button
              className="fm-btn-primary"
              onClick={() => onToast("Seasonal lookbook alert enabled")}
            >
              Get Drop Alerts
            </button>
          </div>
          <div className="fm-grid-3">
            {PIN_MEDIA.map((url, idx) => (
              <div key={url} className="fm-card">
                <img
                  src={url}
                  alt={`Floral studio ${idx + 1}`}
                  style={{ width: "100%", height: 220, objectFit: "cover" }}
                  loading="lazy"
                  onError={(e) => {
                    if (e.currentTarget.src !== FALLBACK_FLOWER_PHOTO) {
                      e.currentTarget.src = FALLBACK_FLOWER_PHOTO;
                    }
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}