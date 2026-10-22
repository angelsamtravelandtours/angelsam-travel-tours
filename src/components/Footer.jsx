import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl, contactDetails } from "../data/contact.js";
import Brand from "./Brand.jsx";

const links = [
  { label: "Offers", href: "#offers" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-intro">
          <a className="footer-brand" href="#home" aria-label="AngelSam home">
            <Brand inverse />
          </a>
          <p>
            Travel planning for Bataan experiences, destinations across the Philippines,
            educational tours, and organized group trips.
          </p>
        </div>

        <div>
          <h2>Explore</h2>
          <ul className="footer-links">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2>Contact</h2>
          <ul className="footer-contact">
            <li>
              <Phone aria-hidden="true" size={17} />
              <a href={`tel:${contactDetails.phoneRaw}`}>{contactDetails.phone}</a>
            </li>
            <li>
              <Mail aria-hidden="true" size={17} />
              <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
            </li>
            <li>
              <MessageCircle aria-hidden="true" size={17} />
              <a href={buildWhatsAppUrl()} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </li>
            <li>
              <MapPin aria-hidden="true" size={17} />
              <span>{contactDetails.location}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>Copyright {year} AngelSam Travel & Tours. All rights reserved.</p>
        <p>Package rates and availability are subject to final confirmation.</p>
      </div>
    </footer>
  );
}

export default Footer;
