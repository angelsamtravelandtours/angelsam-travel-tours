import { ArrowRight, Check } from "lucide-react";
import aboutImage from "../assets/offer-covers/8.jpg";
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
            alt="Aerial view of Las Casas Filipinas de Acuzar in Bagac, Bataan"
            loading="lazy"
          />
        </div>

        <div className="about-copy">
          <SectionTitle
            title="A travel team for your group"
            text="AngelSam Travel & Tours helps families, schools, and companies plan trips across the Philippines. We coordinate the itinerary, transportation, and stays with one team."
          />
          <ul className="commitment-list">
            {commitments.map((commitment) => (
              <li key={commitment}>
                <Check aria-hidden="true" size={18} />
                {commitment}
              </li>
            ))}
          </ul>
          <a className="text-link" href="#contact">
            Ask about a custom trip
            <ArrowRight aria-hidden="true" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
