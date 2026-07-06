import SectionTitle from "./SectionTitle.jsx";

function About() {
  return (
    <section className="section about" id="about">
      <div className="container about-grid">
        <div>
          <SectionTitle
            eyebrow="About"
            title="Travel planning made clear, coordinated, and personal"
            text="AngelSam Travel & Tours helps customers move from travel idea to well-arranged trip with dependable support."
          />
        </div>
        <div className="about-copy">
          <p>
            At AngelSam Travel & Tours, we provide hassle-free travel solutions, from
            tour arrangements and transportation to hotel and resort bookings. Whether
            customers are planning a family vacation, educational tour, corporate outing,
            or group adventure, AngelSam Travel & Tours helps make every trip convenient,
            enjoyable, and memorable.
          </p>
          <p>
            Our approach centers on curated travel experiences, practical coordination,
            and attentive travel assistance, so each journey can be shaped around the
            customer's destination, schedule, group size, and travel purpose.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
