import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { Logo } from "@/components/Logo";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  return (
    <header className="cf-header">
      <div className="cf-container cf-header-inner">
        <Link to="/" className="cf-brand" onClick={close}>
          <Logo />
          <span className="cf-brand-text">
            <span className="cf-brand-name">CampusFind</span>
            <span className="cf-brand-college">JNNCE, Shivamogga</span>
          </span>
        </Link>

        <button
          type="button"
          className="cf-menu-button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? "cf-nav cf-nav-open" : "cf-nav"} aria-label="Main">
          <Link to="/" className="cf-nav-link" activeOptions={{ exact: true }} onClick={close}>
            Home
          </Link>
          <Link to="/upload" className="cf-nav-link" onClick={close}>
            Upload Found Item
          </Link>
          <Link to="/items" className="cf-nav-link" onClick={close}>
            Found Items
          </Link>
          <Link to="/about" className="cf-nav-link" onClick={close}>
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
