import React, { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Header({
  t,
  lang,
  setLang,
  theme,
  setTheme,
  favoritesCount,
  cartCount,
  onOpenCart,
  onOpenLogin,
  isAdmin,
  onLogout,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { to: "/", label: t.navHome },
    { to: "/catalog", label: t.navCatalog },
    { to: "/favorites", label: t.navFavorites },
    { to: "/about", label: t.navAbout },
    { to: "/admin", label: t.navAdmin },
  ];

  return (
    <header className="fm-header">
      <div className="fm-header-inner">
        <NavLink to="/" className="fm-logo" onClick={() => setMenuOpen(false)}>
          <span>🌷</span>
          <span>{t.brand}</span>
        </NavLink>

        <nav className={`fm-nav ${menuOpen ? "open" : ""}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) => `fm-nav-link ${isActive ? "active" : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="fm-header-actions">
          <select
            aria-label="Language selector"
            className="fm-select"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
          >
            <option value="UZ">UZ</option>
            <option value="RU">RU</option>
            <option value="EN">EN</option>
          </select>

          <button
            className="fm-icon-btn"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            title="Toggle theme"
          >
            {theme === "light" ? "☾" : "☀"}
          </button>

          <NavLink to="/favorites" className="fm-icon-btn" title={t.navFavorites}>
            ♥
            {favoritesCount > 0 && <span className="fm-badge">{favoritesCount}</span>}
          </NavLink>

          <button className="fm-icon-btn" onClick={onOpenCart} title={t.cartTitle}>
            🛍
            {cartCount > 0 && <span className="fm-badge">{cartCount}</span>}
          </button>

          {isAdmin ? (
            <button className="fm-btn-secondary" style={{ padding: "7px 12px" }} onClick={onLogout}>
              {t.logout}
            </button>
          ) : (
            <button className="fm-btn-primary" style={{ padding: "7px 12px" }} onClick={onOpenLogin}>
              {t.login}
            </button>
          )}

          <button
            className="fm-hamburger"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}