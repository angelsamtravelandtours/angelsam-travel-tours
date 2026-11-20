import { ArrowUpRight, Compass, GraduationCap, LayoutGrid, Mountain, Search, X } from "lucide-react";
import { useRef, useState } from "react";
import bataanImage from "../assets/offer-covers/1.jpg";
import coastImage from "../assets/offer-covers/16.jpg";
import educationImage from "../assets/offer-covers/9.jpg";
import { offerFilters, services } from "../data/services.js";
import OfferModal from "./OfferModal.jsx";
import SectionTitle from "./SectionTitle.jsx";
import ServiceCard from "./ServiceCard.jsx";

const INITIAL_VISIBLE = 6;
const filterIcons = {
  all: LayoutGrid,
  bataan: Mountain,
  philippines: Compass,
  educational: GraduationCap,
};
const destinationGroups = [
  { id: "bataan", title: "Bataan & Corregidor", image: bataanImage },
  { id: "philippines", title: "Philippine getaways", image: coastImage },
  { id: "educational", title: "Educational tours", image: educationImage },
];

function matchesGroup(service, group) {
  return group === "all" || service.groups.includes(group);
}

function Services({ onInquire }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const searchInput = useRef(null);
  const filterBar = useRef(null);
  const catalogHeading = useRef(null);

  const terms = search.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const filteredServices = services.filter((service) => {
    const keywords = [service.title, service.location, service.category, ...service.tags]
      .join(" ").toLowerCase();
    return matchesGroup(service, activeFilter) && terms.every((term) => keywords.includes(term));
  });
  const visibleServices = expanded ? filteredServices : filteredServices.slice(0, INITIAL_VISIBLE);
  const remainingCount = filteredServices.length - visibleServices.length;

  function updateSearch(value) {
    setSearch(value);
    setExpanded(false);
  }

  function browseGroup(group) {
    updateSearch("");
    setActiveFilter(group);
    catalogHeading.current.scrollIntoView({ block: "start" });
    catalogHeading.current.focus({ preventScroll: true });
  }

  return (
    <section className="section offers-section" id="offers">
      <div className="container">
        <div className="offers-heading-row">
          <SectionTitle
            title="Explore the Philippines"
            text="Find heritage tours, island stays, highland getaways, and school trips."
          />
        </div>

        <div className="destination-grid" role="group" aria-label="Browse by destination or trip type">
          {destinationGroups.map((group) => (
            <button className="destination-link" key={group.id} type="button" aria-label={`Browse ${group.title}`} onClick={() => browseGroup(group.id)}>
              <img src={group.image} alt="" loading="lazy" decoding="async" />
              <span>
                {group.title}
                <ArrowUpRight aria-hidden="true" size={18} />
              </span>
            </button>
          ))}
        </div>

        <h3 className="catalog-heading" ref={catalogHeading} tabIndex="-1">Tour packages</h3>
        <div className="catalog-controls" ref={filterBar}>
          <div className="offer-filters" role="group" aria-label="Filter tour packages">
            {offerFilters.map((filter) => {
              const Icon = filterIcons[filter.id];
              return (
                <button
                  className={`filter-button ${activeFilter === filter.id ? "is-active" : ""}`}
                  type="button"
                  aria-pressed={activeFilter === filter.id}
                  key={filter.id}
                  onClick={() => {
                    setActiveFilter(filter.id);
                    setExpanded(false);
                  }}
                >
                  <Icon aria-hidden="true" size={16} />
                  {filter.label}
                </button>
              );
            })}
          </div>
          <div className="catalog-search">
            <Search aria-hidden="true" size={17} />
            <input
              type="search"
              aria-label="Search packages"
              placeholder="Search packages"
              ref={searchInput}
              value={search}
              onChange={(event) => updateSearch(event.target.value)}
            />
            {search ? (
              <button type="button" aria-label="Clear search" title="Clear search" onClick={() => {
                updateSearch("");
                searchInput.current?.focus();
              }}>
                <X aria-hidden="true" size={16} />
              </button>
            ) : null}
          </div>
        </div>

        <p className="offer-count" role="status">
          {filteredServices.length} {filteredServices.length === 1 ? "package" : "packages"}
        </p>

        {visibleServices.length ? (
          <div className="services-grid" id="package-results">
            {visibleServices.map((service) => (
              <ServiceCard key={service.id} service={service} onOpen={setSelectedService} />
            ))}
          </div>
        ) : (
          <div className="catalog-empty" id="package-results">
            <h4>No matching packages</h4>
            <p>Try another destination or view all packages.</p>
            <button type="button" className="button button-secondary" onClick={() => {
              updateSearch("");
              setActiveFilter("all");
              searchInput.current?.focus();
            }}>View all packages</button>
          </div>
        )}

        {filteredServices.length > INITIAL_VISIBLE ? (
          <div className="show-more-row">
            <button
              className="button button-secondary"
              type="button"
              aria-expanded={expanded}
              aria-controls="package-results"
              onClick={() => {
                if (expanded) filterBar.current?.scrollIntoView({ block: "start" });
                setExpanded(!expanded);
              }}
            >
              {expanded ? "Show fewer packages" : `Show ${remainingCount} more packages`}
            </button>
          </div>
        ) : null}
      </div>

      {selectedService ? (
        <OfferModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onInquire={() => {
            setSelectedService(null);
            onInquire(selectedService);
          }}
        />
      ) : null}
    </section>
  );
}

export default Services;
