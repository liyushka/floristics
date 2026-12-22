import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Footer({ t, onToast }) {
  const [email, setEmail] = useState("");

  const subscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    const list = JSON.parse(localStorage.getItem("fm_newsletter") || "[]");
    localStorage.setItem("fm_newsletter", JSON.stringify([...list, email.trim()]));
    setEmail("");
    onToast("Subscribed to FLORISTIC MAGAZIN updates");
  };

  return (
    <footer className="fm-footer">
      <div className="fm-container fm-grid-4">
        <div>
          <h3 style={{ marginTop: 0 }}>🌷 {t.brand}</h3>
          <p>Botanical flower studio in Tashkent. Telegram concierge: @floristicmagazin_bot</p>
        </div>
        <div>
          <h4 style={{ marginTop: 0 }}>Navigation</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <Link to="/">{t.navHome}</Link>
            <Link to="/catalog">{t.navCatalog}</Link>
            <Link to="/favorites">{t.navFavorites}</Link>
            <Link to="/about">{t.navAbout}</Link>
            <Link to="/admin">{t.navAdmin}</Link>
          </div>
        </div>
        <div>
          <h4 style={{ marginTop: 0 }}>Contact & Social</h4>
          <p style={{ margin: "0 0 6px" }}>+998 71 200 45 88</p>
          <p style={{ margin: "0 0 6px" }}>hello@floristicmagazin.uz</p>
          <a href="https://t.me/floristicmagazin_bot" target="_blank" rel="noreferrer">
            Telegram Bot ↗
          </a>
        </div>
        <div>
          <h4 style={{ marginTop: 0 }}>Newsletter</h4>
          <form onSubmit={subscribe} style={{ display: "flex", gap: 8 }}>
            <input
              className="fm-input"
              type="email"
              required
              placeholder="you@example.uz"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="fm-btn-primary" type="submit">Join</button>
          </form>
        </div>
      </div>
      <div
        className="fm-container"
        style={{ marginTop: 32, paddingTop: 16, borderTop: "1px solid var(--peach)", textAlign: "center" }}
      >
        © 2026 FLORISTIC MAGAZIN. All rights reserved.
      </div>
    </footer>
  );
}