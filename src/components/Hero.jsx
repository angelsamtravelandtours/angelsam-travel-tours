import { ArrowDown, ArrowRight } from "lucide-react";
import heroImage from "../assets/images/palawan-hero.jpg";

function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <img
        className="hero-background"
        src={heroImage}
        alt=""
        width="1800"
        height="1199"
        fetchPriority="high"
      />

      <div className="container hero-content">
        <div className="hero-copy">
          <p className="hero-region">Travel across the Philippines</p>
          <h1 id="hero-title">AngelSam <span>Travel &amp; Tours</span></h1>
          <p className="hero-lede">
            From heritage day trips to island stays, find a tour or plan one
            around your group.
          </p>
          <div className="hero-actions">
            <a className="button button-accent" href="#offers">
              Explore packages <ArrowDown aria-hidden="true" size={17} />
            </a>
            <a className="button button-ghost" href="#contact">
              Request a quote <ArrowRight aria-hidden="true" size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
