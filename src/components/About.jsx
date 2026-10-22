import { ArrowRight, Check } from "lucide-react";
import aboutImage from "../assets/offer-covers/1.jpg";
import SectionTitle from "./SectionTitle.jsx";

const commitments = [
  "Clear package inclusions before booking",
  "Options shaped around your group and schedule",
  "Direct coordination for tours, transfers, and stays",
];

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">
        <div className="about-media">
          <img
            src={aboutImage}
            alt="Las Casas heritage destination in Bataan at sunset"
            loading="lazy"
          />
          <p>
            <span>Local base</span>
            Mariveles, Bataan
          </p>
        </div>

        <div className="about-copy">
          <SectionTitle
            eyebrow="About AngelSam"
            title="A local travel partner for Bataan and beyond"
            text="AngelSam Travel & Tours coordinates practical, enjoyable trips for families, schools, companies, and private groups. The goal is straightforward: one clear plan, dependable assistance, and less work for the traveler."
          />
          <p>
            From heritage routes and island hopping in Bataan to Baguio, Coron,
            Boracay, Tagaytay, and Manila educational tours, each package brings the
            essential trip details together in one place.
          </p>
          <ul className="commitment-list">
            {commitments.map((commitment) => (
              <li key={commitment}>
                <Check aria-hidden="true" size={18} />
                {commitment}
              </li>
            ))}
          </ul>
          <a className="text-link" href="#contact">
            Start planning your trip
            <ArrowRight aria-hidden="true" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
