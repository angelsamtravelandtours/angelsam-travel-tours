import { ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "../data/contact.js";

function CTA() {
  return (
    <section className="cta-section" aria-labelledby="cta-title">
      <div className="container cta-panel">
        <div>
          <p className="eyebrow eyebrow-light">Your trip, your group, your pace</p>
          <h2 id="cta-title">Tell us where you want to go. We will help shape the plan.</h2>
        </div>
        <div className="cta-actions">
          <a className="button button-accent" href="#contact">
            Send an inquiry
            <ArrowRight aria-hidden="true" size={18} />
          </a>
          <a
            className="button button-ghost"
            href={buildWhatsAppUrl(
              "Hello AngelSam Travel & Tours, I would like help planning a trip."
            )}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle aria-hidden="true" size={18} />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export default CTA;
