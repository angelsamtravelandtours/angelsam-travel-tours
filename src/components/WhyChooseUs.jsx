import { trustPoints } from "../data/services.js";
import SectionTitle from "./SectionTitle.jsx";

function WhyChooseUs() {
  return (
    <section className="section">
      <div className="container why-grid">
        <SectionTitle
          eyebrow="Why Choose Us"
          title="Reliable support for different kinds of travelers"
          text="From school trips to family vacations, the goal is simple: easier planning and a more confident travel experience."
        />
        <div className="trust-list">
          {trustPoints.map((point, index) => (
            <article className="trust-item" key={point}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{point}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
