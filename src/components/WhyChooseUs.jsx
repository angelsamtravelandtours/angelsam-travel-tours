import { Bus, Hotel, Route, UsersRound } from "lucide-react";
import { trustPoints } from "../data/services.js";
import SectionTitle from "./SectionTitle.jsx";

const icons = {
  bus: Bus,
  hotel: Hotel,
  route: Route,
  users: UsersRound,
};

function WhyChooseUs() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <SectionTitle
          eyebrow="What we arrange"
          title="The moving parts, coordinated"
          text="Choose a ready-made package or ask for a trip shaped around your own group, pickup point, schedule, and priorities."
        />
        <div className="trust-grid">
          {trustPoints.map((point) => {
            const Icon = icons[point.icon];

            return (
              <article className="trust-item" key={point.title}>
                <span className="trust-icon">
                  <Icon aria-hidden="true" size={24} />
                </span>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
