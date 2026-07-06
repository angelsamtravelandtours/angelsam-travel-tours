import SectionTitle from "./SectionTitle.jsx";
import { reviews } from "../data/reviews.js";

function Reviews() {
  return (
    <section className="section reviews-section" id="reviews">
      <div className="container">
        <SectionTitle
          eyebrow="Guest Reviews"
          title="Real words from AngelSam travelers"
          copy="Messages from previous guests, with names respectfully masked for privacy."
          align="center"
        />
        <div className="reviews-grid">
          {reviews.map((review) => (
            <article className="review-card" key={`${review.sender}-${review.sentTo}`}>
              <div className="review-rating" aria-label="5 star review">
                <span aria-hidden="true">*****</span>
              </div>
              <blockquote>
                <p>{review.quote}</p>
              </blockquote>
              <footer>
                <strong>{review.sender}</strong>
                <span>Sent to {review.sentTo}</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reviews;
