import { useCallback, useMemo, useState } from "react";
import { offerFilters, services } from "../data/services.js";
import OfferModal from "./OfferModal.jsx";
import SectionTitle from "./SectionTitle.jsx";
import ServiceCard from "./ServiceCard.jsx";

const INITIAL_VISIBLE = 9;

function Services() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  const [selectedService, setSelectedService] = useState(null);

  const filteredServices = useMemo(
    () =>
      activeFilter === "all"
        ? services
        : services.filter((service) => service.group === activeFilter),
    [activeFilter]
  );

  const visibleServices = filteredServices.slice(0, visibleCount);
  const remainingCount = filteredServices.length - visibleServices.length;

  const closeModal = useCallback(() => setSelectedService(null), []);

  const handleInquiryClick = (service) => {
    setSelectedService(null);

    window.setTimeout(() => {
      document.querySelector("#inquiry-form")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      window.dispatchEvent(
        new CustomEvent("angelsam:inquire-tour", {
          detail: { title: service.title },
        })
      );
    }, 100);
  };

  return (
    <section className="section offers-section" id="offers">
      <div className="container">
        <div className="offers-heading-row">
          <SectionTitle
            eyebrow="Packages"
            title="Find the trip that fits your group"
            text="Explore Bataan and Corregidor experiences, nationwide getaways, and educational tours. Open any offer to review its official rates, inclusions, and itinerary."
          />
          <p className="offer-count" aria-live="polite">
            <strong>{filteredServices.length}</strong>
            <span>{filteredServices.length === 1 ? "offer" : "offers"}</span>
          </p>
        </div>

        <div className="offer-filters" role="group" aria-label="Filter tour offers">
          {offerFilters.map((filter) => {
            const count =
              filter.id === "all"
                ? services.length
                : services.filter((service) => service.group === filter.id).length;

            return (
              <button
                className={`filter-button ${activeFilter === filter.id ? "is-active" : ""}`}
                type="button"
                aria-pressed={activeFilter === filter.id}
                key={filter.id}
                onClick={() => {
                  setActiveFilter(filter.id);
                  setVisibleCount(INITIAL_VISIBLE);
                }}
              >
                {filter.label}
                <span>{count}</span>
              </button>
            );
          })}
        </div>

        <div
          className="services-grid"
          aria-label={`${filteredServices.length} tour offers`}
        >
          {visibleServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onOpen={setSelectedService}
            />
          ))}
        </div>

        {remainingCount > 0 ? (
          <div className="show-more-row">
            <button
              className="button button-secondary"
              type="button"
              onClick={() => setVisibleCount(filteredServices.length)}
            >
              Show {remainingCount} more {remainingCount === 1 ? "offer" : "offers"}
            </button>
          </div>
        ) : null}
      </div>

      {selectedService ? (
        <OfferModal
          service={selectedService}
          onClose={closeModal}
          onInquire={handleInquiryClick}
        />
      ) : null}
    </section>
  );
}

export default Services;
