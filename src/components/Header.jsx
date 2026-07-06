import { useState } from "react";
import logo from "../assets/images/angelsam-logo.jpg";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Offers", href: "#offers" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Primary navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="AngelSam Travel & Tours home">
          <img
            className="brand-logo"
            src={logo}
            alt="AngelSam Travel & Tours"
          />
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav-panel ${isOpen ? "is-open" : ""}`}>
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="button button-accent nav-cta" href="#contact" onClick={closeMenu}>
            Inquire Now
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Header;
