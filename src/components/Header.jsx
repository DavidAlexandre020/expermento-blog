import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const menuItems = [
  { to: "/episodios", label: "Últimos episódios" },
  { to: "/arquivo", label: "Arquivo" },
  { to: "/sobre", label: "Sobre o podcast" },
  { to: "/comunidade", label: "Comunidade" },
  { to: "/contacto", label: "Contacto" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>
          ACQUIRED
        </Link>
        <div className="header-search">
          <label className="search-wrap" htmlFor="site-search">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </svg>
            <input
              id="site-search"
              type="search"
              placeholder="Search episodes..."
              autoComplete="off"
            />
          </label>
        </div>
        <div className="header-actions">
          <Link to="/episodios" className="header-action-btn header-action-btn--listen">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
            Ouvir
          </Link>
          <div
            className={`header-menu-wrap${menuOpen ? " is-open" : ""}`}
            onMouseEnter={() => setMenuOpen(true)}
            onMouseLeave={() => setMenuOpen(false)}
            onFocusCapture={() => setMenuOpen(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                setMenuOpen(false);
              }
            }}
          >
            <button
              type="button"
              className="header-action-btn header-action-btn--menu"
              aria-label="Menu"
              aria-haspopup="true"
              aria-expanded={menuOpen}
              aria-controls="header-menu-panel"
              id="header-menu-button"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              Menu
            </button>
            <span className="header-menu-bridge" aria-hidden="true" />
            <nav
              className="header-dropdown"
              aria-label="Secções do site"
              id="header-menu-panel"
              aria-hidden={!menuOpen}
              inert={!menuOpen}
            >
              {menuItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `header-dropdown__link${isActive ? " is-active" : ""}`
                  }
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
