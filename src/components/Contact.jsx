import { useEffect, useState } from "react";
import { contactDetails } from "../data/contact.js";
import { services } from "../data/services.js";
import SectionTitle from "./SectionTitle.jsx";

const travelInterests = services.map((service) => service.title);

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedInterest, setSelectedInterest] = useState("");
  const [promptedTour, setPromptedTour] = useState("");

  useEffect(() => {
    const handleTourInquiry = (event) => {
      const title = event.detail?.title;

      if (!title) {
        return;
      }

      setSelectedInterest(title);
      setPromptedTour(title);
      setSubmitted(false);

      window.setTimeout(() => {
        document
          .querySelector('#inquiry-form input[name="name"]')
          ?.focus({ preventScroll: true });
      }, 220);
    };

    window.addEventListener("angelsam:inquire-tour", handleTourInquiry);

    return () => {
      window.removeEventListener("angelsam:inquire-tour", handleTourInquiry);
    };
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const inquiry = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone") || "Not provided",
      interest: formData.get("interest"),
      travelDate: formData.get("travelDate") || "Not provided",
      adults: formData.get("adults") || "Not provided",
      children: formData.get("children") || "Not provided",
      childrenAges: formData.get("childrenAges") || "Not applicable",
      pickupLocation: formData.get("pickupLocation") || "Not provided",
      transferIncluded: formData.get("transferIncluded") || "Not provided",
      message: formData.get("message"),
    };
    const subject = `Travel inquiry from ${inquiry.name}`;
    const body = [
      "Hello AngelSam Travel & Tours,",
      "",
      "I would like to inquire about your travel services.",
      "",
      `Full Name: ${inquiry.name}`,
      `Email Address: ${inquiry.email}`,
      `Phone Number: ${inquiry.phone}`,
      `Travel Interest: ${inquiry.interest}`,
      `Preferred Travel Date: ${inquiry.travelDate}`,
      `Number of Adults: ${inquiry.adults}`,
      `Number of Children: ${inquiry.children}`,
      `Children Ages: ${inquiry.childrenAges}`,
      `Pickup Location: ${inquiry.pickupLocation}`,
      `Transfer Included: ${inquiry.transferIncluded}`,
      "",
      "Message:",
      inquiry.message,
    ].join("\n");

    window.location.href = `mailto:${contactDetails.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
    setPromptedTour("");
    setSelectedInterest("");
    event.currentTarget.reset();
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-grid">
        <div className="contact-details">
          <SectionTitle
            eyebrow="Contact"
            title="Send AngelSam Travel & Tours an inquiry"
            text="Share your travel interest, preferred date, and message. On submit, the site opens a ready-to-send email inquiry for AngelSam Travel & Tours."
          />
          <dl className="details-list">
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${contactDetails.phoneRaw}`}>{contactDetails.phone}</a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
              </dd>
            </div>
            <div>
              <dt>Facebook</dt>
              <dd>
                <a href={contactDetails.facebookUrl} target="_blank" rel="noreferrer">
                  {contactDetails.facebook}
                </a>
              </dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a href={contactDetails.whatsappUrl} target="_blank" rel="noreferrer">
                  {contactDetails.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt>Viber</dt>
              <dd>
                <a href={contactDetails.viberUrl}>{contactDetails.phone}</a>
              </dd>
            </div>
            <div>
              <dt>Business Location</dt>
              <dd>{contactDetails.location}</dd>
            </div>
          </dl>
        </div>

        <form
          className={`contact-form ${promptedTour ? "is-ready" : ""}`}
          id="inquiry-form"
          onSubmit={handleSubmit}
        >
          {promptedTour ? (
            <p className="form-note inquiry-ready-note form-wide" role="status">
              Inquiry form ready for {promptedTour}.
            </p>
          ) : null}
          <label>
            Full Name
            <input name="name" type="text" autoComplete="name" required />
          </label>
          <label>
            Email Address
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Phone Number
            <input name="phone" type="tel" autoComplete="tel" />
          </label>
          <label>
            Travel Interest
            <select
              name="interest"
              value={selectedInterest}
              onChange={(event) => {
                setSelectedInterest(event.target.value);
                setPromptedTour("");
              }}
              required
            >
              <option value="" disabled>
                Select a travel interest
              </option>
              {travelInterests.map((interest) => (
                <option key={interest} value={interest}>
                  {interest}
                </option>
              ))}
            </select>
          </label>
          <label>
            Preferred Travel Date
            <input name="travelDate" type="date" />
          </label>
          <label>
            Number of Adults
            <input name="adults" type="number" min="0" inputMode="numeric" />
          </label>
          <label>
            Number of Children
            <input name="children" type="number" min="0" inputMode="numeric" />
          </label>
          <label className="form-wide">
            Children Ages
            <input
              name="childrenAges"
              type="text"
              placeholder="Example: 4, 7, 12"
            />
          </label>
          <label className="form-wide">
            Pickup Location
            <input
              name="pickupLocation"
              type="text"
              placeholder="Example: Mariveles, Bataan"
            />
          </label>
          <fieldset className="transfer-options form-wide">
            <legend>Transfer Included</legend>
            <label>
              <input name="transferIncluded" type="radio" value="Yes" required />
              Yes
            </label>
            <label>
              <input name="transferIncluded" type="radio" value="No" />
              No
            </label>
          </fieldset>
          <label className="form-wide">
            Message
            <textarea name="message" rows="5" required />
          </label>
          <button className="button button-primary form-wide" type="submit">
            Submit Inquiry
          </button>
          {submitted ? (
            <p className="form-note form-wide" role="status">
              Your email app should open with your inquiry details. Please review and send
              the email to AngelSam Travel & Tours.
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}

export default Contact;
