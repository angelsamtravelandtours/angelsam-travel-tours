import { ArrowUpRight, Clock3, MapPin } from "lucide-react";

function ServiceCard({ service, onOpen }) {
  return (
    <article className="service-card">
      <button
        className="service-image-button"
        type="button"
        onClick={() => onOpen(service)}
        aria-label={`View package details for ${service.title}`}
      >
        <img src={service.cover} alt="" loading="lazy" />
        <span className="service-number">{String(service.id).padStart(2, "0")}</span>
        {service.isNew ? <span className="new-badge service-new-badge">New</span> : null}
      </button>

      <div className="service-card-body">
        <p className="service-category">{service.category}</p>
        <h3>{service.title}</h3>
        <div className="service-meta">
          <span>
            <MapPin aria-hidden="true" size={16} />
            {service.location}
          </span>
          <span>
            <Clock3 aria-hidden="true" size={16} />
            {service.duration}
          </span>
        </div>
        <p className="service-description">{service.description}</p>
        <div className="service-card-footer">
          <strong>{service.price}</strong>
          <button
            className="service-action"
            type="button"
            onClick={() => onOpen(service)}
            aria-label={`View ${service.title}`}
          >
            View package
            <ArrowUpRight aria-hidden="true" size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default ServiceCard;
