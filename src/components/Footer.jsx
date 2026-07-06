import { contactDetails } from "../data/contact.js";
import logo from "../assets/images/angelsam-logo.jpg";

const links = [
  { label: "Home", href: "#home" },
  { label: "Offers", href: "#offers" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <a className="footer-brand" href="#home">
            <img
              className="footer-logo"
              src={logo}
              alt="AngelSam Travel & Tours"
            />
          </a>
          <p>Crafting journeys beyond ordinary travel</p>
        </div>
        <div>
          <h2>Quick links</h2>
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Contact details</h2>
          <p>
            Phone: <a href={`tel:${contactDetails.phoneRaw}`}>{contactDetails.phone}</a>
          </p>
          <p>
            Email: <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
          </p>
          <p>
            Facebook:{" "}
            <a href={contactDetails.facebookUrl} target="_blank" rel="noreferrer">
              {contactDetails.facebook}
            </a>
          </p>
          <p>
            WhatsApp:{" "}
            <a href={contactDetails.whatsappUrl} target="_blank" rel="noreferrer">
              {contactDetails.phone}
            </a>
          </p>
          <p>
            Viber: <a href={contactDetails.viberUrl}>{contactDetails.phone}</a>
          </p>
          <p>Business Location: {contactDetails.location}</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>Copyright {year} AngelSam Travel & Tours. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
