function ServiceCard({ service, index, onOpen }) {
  return (
    <button
      className="service-card"
      type="button"
      onClick={() => onOpen(service)}
      aria-label={`View full details for ${service.title}`}
    >
      <span className="service-cover" aria-hidden="true">
        <img src={service.cover} alt="" />
        <span className="service-cover-shade" />
        <span className="service-cover-content">
          <span className="service-topline">
            <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
            <span className="service-category">{service.category}</span>
          </span>
          <h3>{service.title}</h3>
        </span>
      </span>
      <span className="service-card-body">
        <span>{service.description}</span>
        <span className="service-action">
          {service.poster ? "View full details" : "Details to follow"}
        </span>
      </span>
    </button>
  );
}

export default ServiceCard;
