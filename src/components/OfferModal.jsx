import { useEffect, useRef } from "react";
import {
  Clock3,
  ExternalLink,
  MapPin,
  MessageCircle,
  Tag,
  X,
} from "lucide-react";

function OfferModal({ service, onClose, onInquire }) {
  const closeButtonRef = useRef(null);
  const modalRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusableElements = modalRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );

      if (!focusableElements?.length) {
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="offer-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        className="offer-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="offer-modal-title"
        aria-describedby="offer-modal-description"
        ref={modalRef}
      >
        <button
          className="icon-button offer-modal-close"
          type="button"
          aria-label="Close package details"
          onClick={onClose}
          ref={closeButtonRef}
        >
          <X aria-hidden="true" size={22} />
        </button>

        <div className="offer-modal-poster">
          <img src={service.poster} alt={service.posterAlt} />
        </div>

        <div className="offer-modal-details">
          <div>
            <div className="offer-modal-kicker">
              <span>Offer {String(service.id).padStart(2, "0")}</span>
              {service.isNew ? <span className="new-badge">New</span> : null}
            </div>
            <h2 id="offer-modal-title">{service.title}</h2>
            <p className="offer-modal-description" id="offer-modal-description">
              {service.description}
            </p>
          </div>

          <dl className="offer-facts">
            <div>
              <MapPin aria-hidden="true" size={20} />
              <dt>Destination</dt>
              <dd>{service.location}</dd>
            </div>
            <div>
              <Clock3 aria-hidden="true" size={20} />
              <dt>Duration</dt>
              <dd>{service.duration}</dd>
            </div>
            <div>
              <Tag aria-hidden="true" size={20} />
              <dt>Rate</dt>
              <dd>{service.price} per person</dd>
            </div>
          </dl>

          <p className="rate-disclaimer">
            Rates and availability may change based on group size, travel date, and final
            arrangements. See the official poster for package terms.
          </p>

          <div className="offer-modal-actions">
            <button
              className="button button-primary"
              type="button"
              onClick={() => onInquire(service)}
            >
              <MessageCircle aria-hidden="true" size={18} />
              Inquire about this tour
            </button>
            <a
              className="button button-secondary"
              href={service.poster}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink aria-hidden="true" size={18} />
              Open poster
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default OfferModal;
