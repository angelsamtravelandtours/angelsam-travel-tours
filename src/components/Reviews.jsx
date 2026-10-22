import { Quote } from "lucide-react";
import { reviews } from "../data/reviews.js";
import SectionTitle from "./SectionTitle.jsx";

function Reviews() {
  return (
    <section className="section reviews-section" id="reviews">
      <div className="container">
        <div className="reviews-heading-row">
          <SectionTitle
            eyebrow="Guest messages"
            title="Travelers remember the care behind the trip"
            text="Messages shared by previous guests. Names are partially masked for privacy."
          />
        </div>
        <div className="reviews-grid">
          {reviews.map((review) => (
            <article className="review-card" key={`${review.sender}-${review.sentTo}`}>
              <Quote className="review-quote-icon" aria-hidden="true" size={30} />
              <blockquote>
                <p>{review.quote}</p>
              </blockquote>
              <footer>
                <strong>{review.sender}</strong>
                <span>Message sent to {review.sentTo}</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reviews;
