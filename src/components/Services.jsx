import { useEffect, useState } from "react";
import { services } from "../data/services.js";
import SectionTitle from "./SectionTitle.jsx";
import ServiceCard from "./ServiceCard.jsx";

function Services() {
  const [selectedService, setSelectedService] = useState(null);

  const handleInquiryClick = (service) => {
    setSelectedService(null);

    window.setTimeout(() => {
      const form = document.querySelector("#inquiry-form");

      form?.scrollIntoView({ behavior: "smooth", block: "start" });
      window.dispatchEvent(
        new CustomEvent("angelsam:inquire-tour", {
          detail: { title: service.title },
        })
      );
    }, 80);
  };

  useEffect(() => {
    if (!selectedService) {
      document.body.style.overflow = "";
      return undefined;
    }

    document.body.style.overflow = "hidden";
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedService(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedService]);

  return (
    <section className="section section-muted" id="offers">
      <div className="container">
        <SectionTitle
          eyebrow="Offers"
          title="Tour Packages and Offers"
          text="Browse AngelSam Travel & Tours packages. Select a card to view the full poster details when available."
          align="center"
        />
        <div className="services-grid">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              index={index}
              onOpen={setSelectedService}
            />
          ))}
        </div>
      </div>

      {selectedService ? (
        <div
          className="offer-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedService(null);
            }
          }}
        >
          <section
            className="offer-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="offer-modal-title"
          >
            <div className="offer-modal-header">
              <div>
                <p className="offer-modal-category">{selectedService.category}</p>
                <h2 id="offer-modal-title">{selectedService.title}</h2>
              </div>
              <button
                className="offer-modal-close"
                type="button"
                aria-label="Close offer details"
                onClick={() => setSelectedService(null)}
              >
                X
              </button>
            </div>
            <div className="offer-modal-body">
              {selectedService.poster ? (
                <>
                  <div className="offer-poster-frame">
                    <img src={selectedService.poster} alt={selectedService.posterAlt} />
                  </div>
                  <div className="offer-modal-actions">
                    <a
                      className="button button-secondary"
                      href={selectedService.poster}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open Full-size Poster
                    </a>
                    <button
                      className="button button-primary"
                      type="button"
                      onClick={() => handleInquiryClick(selectedService)}
                    >
                      Inquire About This Tour
                    </button>
                  </div>
                </>
              ) : (
                <div className="offer-details-fallback">
                  <h3>Poster to be added</h3>
                  <p>{selectedService.description}</p>
                  <button
                    className="button button-primary"
                    type="button"
                    onClick={() => handleInquiryClick(selectedService)}
                  >
                    Inquire About This Tour
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>
      ) : null}
    </section>
  );
}

export default Services;
