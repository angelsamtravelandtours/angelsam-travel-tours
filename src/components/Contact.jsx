import {
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { useEffect, useState } from "react";
import { buildWhatsAppUrl, contactDetails } from "../data/contact.js";
import { services } from "../data/services.js";
import SectionTitle from "./SectionTitle.jsx";

const travelInterests = services.map((service) => service.title);

function getLocalDateValue() {
  const now = new Date();
  const localTime = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return localTime.toISOString().slice(0, 10);
}

function buildInquiryMessage(form) {
  const formData = new FormData(form);

  return [
    "Hello AngelSam Travel & Tours,",
    "",
    "I would like to request a travel quotation.",
    "",
    `Name: ${formData.get("name")}`,
    `Phone: ${formData.get("phone")}`,
    `Email: ${formData.get("email") || "Not provided"}`,
    `Package: ${formData.get("interest")}`,
    `Preferred date: ${formData.get("travelDate") || "Flexible / not provided"}`,
    `Adults: ${formData.get("adults") || "Not provided"}`,
    `Children: ${formData.get("children") || "0"}`,
    `Pickup location: ${formData.get("pickupLocation") || "Not provided"}`,
    "",
    "Trip notes:",
    formData.get("message") || "No additional notes.",
  ].join("\n");
}

function buildEmailUrl(message) {
  const subject = "Travel quotation request";
  return `mailto:${contactDetails.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  document.body.appendChild(textArea);
  textArea.select();
  document.execCommand("copy");
  textArea.remove();
}

function Contact() {
  const [selectedInterest, setSelectedInterest] = useState("");
  const [promptedTour, setPromptedTour] = useState("");
  const [sendMethod, setSendMethod] = useState("whatsapp");
  const [feedback, setFeedback] = useState("");
  const minimumTravelDate = getLocalDateValue();

  useEffect(() => {
    const handleTourInquiry = (event) => {
      const title = event.detail?.title;

      if (!title) {
        return;
      }

      setSelectedInterest(title);
      setPromptedTour(title);
      setFeedback("");

      window.setTimeout(() => {
        document
          .querySelector('#inquiry-form input[name="name"]')
          ?.focus({ preventScroll: true });
      }, 240);
    };

    window.addEventListener("angelsam:inquire-tour", handleTourInquiry);
    return () => window.removeEventListener("angelsam:inquire-tour", handleTourInquiry);
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = buildInquiryMessage(event.currentTarget);

    if (sendMethod === "email") {
      window.location.href = buildEmailUrl(message);
      setFeedback("Your email app opened with the inquiry. Review it, then tap send.");
    } else {
      window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
      setFeedback("WhatsApp opened with your inquiry. Review it there, then tap send.");
    }

    setPromptedTour("");
  };

  const handleCopy = async (event) => {
    const form = event.currentTarget.form;

    if (!form.reportValidity()) {
      return;
    }

    try {
      await copyText(buildInquiryMessage(form));
      setFeedback("Inquiry details copied. You can paste them into SMS, Messenger, or any app.");
      setPromptedTour("");
    } catch {
      setFeedback("Copying was blocked by the browser. Please choose WhatsApp or email.");
    }
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-grid">
        <div className="contact-details">
          <SectionTitle
            eyebrow="Plan your trip"
            title="Start with the details you already know"
            text="Share your preferred package, date, group size, and pickup point, then choose WhatsApp or email. You can also copy the details for any other app."
          />

          <address className="contact-list">
            <a href={`tel:${contactDetails.phoneRaw}`}>
              <Phone aria-hidden="true" size={20} />
              <span>
                <small>Call or text</small>
                {contactDetails.phone}
              </span>
            </a>
            <a href={`mailto:${contactDetails.email}`}>
              <Mail aria-hidden="true" size={20} />
              <span>
                <small>Email</small>
                {contactDetails.email}
              </span>
            </a>
            <a href={buildWhatsAppUrl()} target="_blank" rel="noreferrer">
              <MessageCircle aria-hidden="true" size={20} />
              <span>
                <small>WhatsApp</small>
                Chat with AngelSam
              </span>
            </a>
            <p>
              <MapPin aria-hidden="true" size={20} />
              <span>
                <small>Office</small>
                {contactDetails.location}
              </span>
            </p>
          </address>
        </div>

        <form
          className={`contact-form ${promptedTour ? "is-ready" : ""}`}
          id="inquiry-form"
          onSubmit={handleSubmit}
        >
          <div className="form-heading form-wide">
            <Send aria-hidden="true" size={22} />
            <div>
              <h2>Request a quotation</h2>
              <p>Fields marked with an asterisk are required.</p>
            </div>
          </div>

          {promptedTour ? (
            <p className="form-note form-wide" role="status">
              Selected package: <strong>{promptedTour}</strong>
            </p>
          ) : null}

          <label>
            Full name *
            <input name="name" type="text" autoComplete="name" required />
          </label>
          <label>
            Phone number *
            <input name="phone" type="tel" autoComplete="tel" required />
          </label>
          <label className="form-wide">
            Email address
            <input name="email" type="email" autoComplete="email" />
          </label>
          <label className="form-wide">
            Package or destination *
            <select
              name="interest"
              value={selectedInterest}
              onChange={(event) => {
                setSelectedInterest(event.target.value);
                setPromptedTour("");
                setFeedback("");
              }}
              required
            >
              <option value="" disabled>
                Select an offer
              </option>
              {travelInterests.map((interest) => (
                <option key={interest} value={interest}>
                  {interest}
                </option>
              ))}
              <option value="Custom itinerary">Custom itinerary</option>
            </select>
          </label>
          <label>
            Preferred travel date
            <input name="travelDate" type="date" min={minimumTravelDate} />
          </label>
          <label>
            Pickup location
            <input name="pickupLocation" type="text" placeholder="City or municipality" />
          </label>
          <label>
            Number of adults
            <input name="adults" type="number" min="1" inputMode="numeric" />
          </label>
          <label>
            Number of children
            <input name="children" type="number" min="0" inputMode="numeric" />
          </label>
          <label className="form-wide">
            Trip notes
            <textarea
              name="message"
              rows="4"
              placeholder="Tell us about your group, schedule, or special requests."
            />
          </label>

          <fieldset className="send-method form-wide">
            <legend>Send inquiry via</legend>
            <div className="send-method-options">
              <label
                className={`send-method-option ${sendMethod === "whatsapp" ? "is-active" : ""}`}
              >
                <input
                  type="radio"
                  name="sendMethod"
                  value="whatsapp"
                  checked={sendMethod === "whatsapp"}
                  onChange={() => {
                    setSendMethod("whatsapp");
                    setFeedback("");
                  }}
                />
                <MessageCircle aria-hidden="true" size={20} />
                <span>
                  WhatsApp
                  <small>Open a ready-to-send chat</small>
                </span>
              </label>
              <label
                className={`send-method-option ${sendMethod === "email" ? "is-active" : ""}`}
              >
                <input
                  type="radio"
                  name="sendMethod"
                  value="email"
                  checked={sendMethod === "email"}
                  onChange={() => {
                    setSendMethod("email");
                    setFeedback("");
                  }}
                />
                <Mail aria-hidden="true" size={20} />
                <span>
                  Email
                  <small>Use your email app instead</small>
                </span>
              </label>
            </div>
          </fieldset>

          <div className="form-actions form-wide">
            <button className="button button-primary" type="submit">
              {sendMethod === "whatsapp" ? (
                <MessageCircle aria-hidden="true" size={18} />
              ) : (
                <Mail aria-hidden="true" size={18} />
              )}
              Continue in {sendMethod === "whatsapp" ? "WhatsApp" : "Email"}
            </button>
            <button className="button button-secondary" type="button" onClick={handleCopy}>
              <Copy aria-hidden="true" size={18} />
              Copy inquiry
            </button>
          </div>

          {feedback ? (
            <p className="form-success form-wide" role="status">
              {feedback}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}

export default Contact;
