import { ArrowUpRight, Clock3, MapPin } from "lucide-react";

function ServiceCard({ service, onOpen }) {
  return (
    <article className="service-card">
      <div className="service-image">
        <img src={service.cover} alt="" loading="lazy" decoding="async" />
      </div>

      <div className="service-card-body">
        <p className="service-category">{service.category}</p>
        <h4>{service.title}</h4>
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
        <div className="service-card-footer">
          <div>
            <strong>{service.price} per person</strong>
            {service.rateNote ? <small>{service.rateNote}</small> : null}
          </div>
          <button
            className="service-action"
            type="button"
            onClick={() => onOpen(service)}
            aria-label={`View ${service.title}`}
            title="View package"
          >
            <span>Details</span>
            <ArrowUpRight aria-hidden="true" size={19} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default ServiceCard;
