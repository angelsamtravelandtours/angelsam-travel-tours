import { ArrowRight, MapPin, Route, UsersRound } from "lucide-react";
import heroImage from "../assets/images/palawan-hero.jpg";

const highlights = [
  {
    icon: MapPin,
    label: "Philippines-wide",
    text: "Tours planned from our Bataan base",
  },
  {
    icon: Route,
    label: "25 tour offers",
    text: "Day trips to multi-day stays",
  },
  {
    icon: UsersRound,
    label: "Built for groups",
    text: "Families, schools, and companies",
  },
];

function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <img
        className="hero-background"
        src={heroImage}
        alt="Aerial view of a Philippine coastline with clear blue water"
        fetchPriority="high"
      />
      <div className="hero-overlay" />

      <div className="container hero-content">
        <div className="hero-copy">
          <p className="eyebrow eyebrow-light">Philippines-wide travel planning</p>
          <h1 id="hero-title">AngelSam Travel & Tours</h1>
          <p className="hero-lede">
            Curated Bataan experiences and getaways across the Philippines, with group
            tours, stays, and transfers planned with practical local support.
          </p>
          <div className="hero-actions">
            <a className="button button-accent" href="#offers">
              Explore 25 offers
              <ArrowRight aria-hidden="true" size={18} />
            </a>
            <a className="button button-ghost" href="#contact">
              Plan your trip
            </a>
          </div>
        </div>

        <div className="hero-highlights" aria-label="AngelSam highlights">
          {highlights.map(({ icon: Icon, label, text }) => (
            <div className="hero-highlight" key={label}>
              <Icon aria-hidden="true" size={22} />
              <span>
                <strong>{label}</strong>
                <small>{text}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
