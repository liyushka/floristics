import React from "react";

export default function FlowerCard({
  product,
  t,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onSelectProduct,
}) {
  return (
    <article className="fm-card">
      <div className="fm-card-img-wrap">
        <img
          src={product.image_url}
          alt={product.name}
          className="fm-card-img"
          loading="lazy"
        />
      </div>
      <div className="fm-card-body">
        <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
          <small style={{ fontWeight: 700, textTransform: "uppercase" }}>{product.category}</small>
          <small style={{ fontWeight: 700 }}>
            {product.is_available ? t.inStock : t.outOfStock}
          </small>
        </div>

        <h3 style={{ margin: 0, fontSize: "1.15rem" }}>{product.name}</h3>
        <p style={{ margin: 0, fontSize: "0.9rem", opacity: 0.9 }}>{product.description}</p>
        <strong style={{ fontSize: "1.08rem", marginTop: "auto" }}>
          {Number(product.price).toLocaleString("en-US")} UZS
        </strong>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button
            className="fm-btn-primary"
            style={{ flex: 1, padding: "9px 12px" }}
            disabled={!product.is_available}
            onClick={() => onAddToCart(product, 1)}
          >
            {t.addToCart}
          </button>
          <button
            className="fm-icon-btn"
            onClick={() => onToggleFavorite(product.id)}
            aria-label="Favorite"
          >
            {isFavorite ? "♥" : "♡"}
          </button>
          {onSelectProduct && (
            <button
              className="fm-btn-secondary"
              style={{ padding: "9px 12px" }}
              onClick={() => onSelectProduct(product)}
            >
              {t.details}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}