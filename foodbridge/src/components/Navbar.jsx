import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, Sprout } from "lucide-react";

const links = [
  ["Explore food", "/food"],
  ["Find a centre", "/centres"],
  ["Our impact", "/impact"],
  ["About", "/about"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <nav className="nav-wrap container">
        <Link to="/" className="brand" onClick={close}>
          <span className="brand-mark">
            <Sprout size={21} strokeWidth={2.2} />
          </span>
          <span>
            foodbridge<span className="brand-dot">.</span>
          </span>
        </Link>
        <div className={`nav-links ${open ? "nav-open" : ""}`}>
          {links.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              onClick={close}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/donate"
            className="button button-small nav-donate"
            onClick={close}
          >
            Donate food <span>↗</span>
          </Link>
        </div>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
    </header>
  );
}
