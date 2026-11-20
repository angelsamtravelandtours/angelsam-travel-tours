import { ArrowRight, Clock3, ExternalLink, MapPin, Tag, X } from "lucide-react";
import { useLayoutEffect, useRef } from "react";

function OfferModal({ service, onClose, onInquire }) {
  const dialogRef = useRef(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      className="offer-modal"
      aria-labelledby="offer-modal-title"
      ref={dialogRef}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="offer-modal-bar">
        <span>Package details</span>
        <button
          className="icon-button offer-modal-close"
          type="button"
          aria-label="Close package details"
          title="Close package details"
          onClick={onClose}
          autoFocus
        >
          <X aria-hidden="true" size={20} />
        </button>
      </div>

      <div className="offer-modal-layout">
        <div className="offer-modal-details">
          <p className="service-category">{service.category}</p>
          <h2 id="offer-modal-title">{service.title}</h2>
          <p className="offer-modal-description">{service.description}</p>

          <dl className="offer-facts">
            <div>
              <dt><MapPin aria-hidden="true" size={17} /> Destination</dt>
              <dd>{service.location}</dd>
            </div>
            <div>
              <dt><Clock3 aria-hidden="true" size={17} /> Duration</dt>
              <dd>{service.duration}</dd>
            </div>
            <div>
              <dt><Tag aria-hidden="true" size={17} /> Rate</dt>
              <dd>
                {service.price} per person
                {service.rateNote ? <small>{service.rateNote}</small> : null}
              </dd>
            </div>
          </dl>

          <p className="rate-disclaimer">
            Rates and availability are confirmed when you request a quote.
          </p>

          <div className="offer-modal-actions">
            <button className="button button-primary" type="button" onClick={onInquire}>
              Request a quote <ArrowRight aria-hidden="true" size={17} />
            </button>
            <a className="button button-secondary" href={service.poster} target="_blank" rel="noopener noreferrer">
              Open full poster <ExternalLink aria-hidden="true" size={16} />
            </a>
          </div>
        </div>

        <div className="offer-modal-poster">
          <img src={service.poster} alt={service.posterAlt} />
        </div>
      </div>
    </dialog>
  );
}

export default OfferModal;
