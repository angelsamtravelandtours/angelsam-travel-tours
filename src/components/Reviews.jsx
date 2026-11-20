import { Quote } from "lucide-react";
import { reviews } from "../data/reviews.js";
import SectionTitle from "./SectionTitle.jsx";

function Reviews() {
  return (
    <section className="section reviews-section" id="reviews">
      <div className="container">
        <div className="reviews-heading-row">
          <SectionTitle
            title="A word from our travelers"
          />
        </div>
        <div className="reviews-grid">
          {reviews.map((review) => (
            <article className="review-card" key={`${review.sender}-${review.sentTo}`}>
              <Quote className="review-quote-icon" aria-hidden="true" size={23} />
              <blockquote>
                <p>{review.quote}</p>
              </blockquote>
              <footer>
                <strong>{review.sender}</strong>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reviews;
