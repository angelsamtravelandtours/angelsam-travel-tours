import heroImage from "../assets/images/palawan-hero.jpg";

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">AngelSam Travel & Tours</p>
          <h1>Crafting journeys beyond ordinary travel</h1>
          <p className="hero-lede">
            AngelSam Travel & Tours provides hassle-free travel solutions for local tours,
            hotel bookings, transportation, educational trips, corporate outings, and
            customized itineraries.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#offers">
              View Offers
            </a>
            <a className="button button-secondary" href="#contact">
              Contact Us
            </a>
          </div>
        </div>

        <div className="hero-media" aria-label="Coastal travel destination in the Philippines">
          <img src={heroImage} alt="A scenic Philippine island coastline viewed from above" />
          <div className="itinerary-card">
            <span>Curated travel support</span>
            <strong>Local tours, transfers, stays, and group itineraries</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
