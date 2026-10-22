import { Menu, MessageCircle, X } from "lucide-react";
import { useEffect, useState } from "react";
import { buildWhatsAppUrl } from "../data/contact.js";
import Brand from "./Brand.jsx";

const navLinks = [
  { label: "Offers", href: "#offers" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Primary navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="AngelSam home">
          <Brand artwork />
        </a>

        <button
          className="icon-button menu-toggle"
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="primary-menu"
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <div className={`nav-panel ${isOpen ? "is-open" : ""}`} id="primary-menu">
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            className="button button-primary nav-cta"
            href={buildWhatsAppUrl(
              "Hello AngelSam Travel & Tours, I would like to inquire about a trip."
            )}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            <MessageCircle aria-hidden="true" size={18} />
            Inquire
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Header;
