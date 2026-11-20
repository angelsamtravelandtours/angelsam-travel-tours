import { ArrowUpRight, Copy, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { buildWhatsAppUrl, contactDetails } from "../data/contact.js";
import { services } from "../data/services.js";
import SectionTitle from "./SectionTitle.jsx";

const contactFields = [
  { name: "name", label: "Full name", autoComplete: "name", required: true, maxLength: 100 },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel", required: true, maxLength: 40 },
  { name: "email", label: "Email address", type: "email", autoComplete: "email", maxLength: 160, wide: true },
];

const tripFields = [
  { name: "interest", label: "Package or destination", required: true, wide: true },
  { name: "travelDate", label: "Preferred travel date", type: "date" },
  { name: "pickupLocation", label: "Pickup location", placeholder: "City or municipality", maxLength: 100 },
  { name: "adults", label: "Adults", type: "number", inputMode: "numeric", min: "1" },
  { name: "children", label: "Children", type: "number", inputMode: "numeric", min: "0" },
  { name: "message", label: "Trip notes", maxLength: 600, wide: true },
];

const fieldGroups = [
  { label: "Trip details", fields: tripFields },
  { label: "Your contact details", fields: contactFields },
];

function localDate() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}

function validateInquiry(form, minimumDate) {
  const errors = {};

  for (const { name, required, label } of [...tripFields, ...contactFields]) {
    const field = form.elements.namedItem(name);
    if (field.validity.badInput || field.validity.stepMismatch || (name !== "travelDate" && field.validity.rangeUnderflow)) {
      errors[name] = name === "travelDate" ? "Enter a valid travel date." : `Enter a whole number of ${label.toLowerCase()} (minimum ${field.min}).`;
    } else if (required && !field.value.trim()) {
      errors[name] = name === "interest" ? "Choose a package or custom itinerary." : `Enter your ${label.toLowerCase()}.`;
    } else if (field.validity.typeMismatch) {
      errors[name] = "Enter an email address in the format name@example.com.";
    } else if (name === "travelDate" && field.value && field.value < minimumDate) {
      errors[name] = "Choose today or a future date.";
    }
  }

  return errors;
}

function buildInquiryMessage(form) {
  const values = new FormData(form);
  const value = (name, fallback) => values.get(name)?.trim() || fallback;
  const packageName = form.elements.interest.selectedOptions[0].textContent;

  return [
    "Hello AngelSam Travel & Tours,",
    "",
    "I would like to request a travel quotation.",
    "",
    `Name: ${value("name")}`,
    `Phone: ${value("phone")}`,
    `Email: ${value("email", "Not provided")}`,
    `Package: ${packageName}`,
    `Preferred date: ${value("travelDate", "Flexible")}`,
    `Adults: ${value("adults", "Not provided")}`,
    `Children: ${value("children", "Not provided")}`,
    `Pickup location: ${value("pickupLocation", "Not provided")}`,
    "",
    "Trip notes:",
    value("message", "No additional notes."),
  ].join("\n");
}

function Contact({ inquiry }) {
  const [selectedInterest, setSelectedInterest] = useState("");
  const [minimumDate, setMinimumDate] = useState(localDate);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState("");
  const [copyDraft, setCopyDraft] = useState("");
  const formRef = useRef(null);
  const draftRef = useRef(null);
  const revision = useRef(0);

  useEffect(() => {
    if (!inquiry) return;

    revision.current += 1;
    setSelectedInterest(String(inquiry.id));
    setErrors((current) => ({ ...current, interest: undefined }));
    setFeedback("");
    setCopyDraft("");
    const form = formRef.current;
    form.scrollIntoView({ block: "start" });
    form.elements.interest.focus({ preventScroll: true });
  }, [inquiry]);

  useEffect(() => {
    if (!copyDraft) return;
    draftRef.current?.focus();
    draftRef.current?.select();
  }, [copyDraft]);

  function handleFormChange(event) {
    revision.current += 1;
    setErrors((current) => ({ ...current, [event.target.name]: undefined }));
    setFeedback("");
    setCopyDraft("");
  }

  function handleFieldBlur(event) {
    const field = event.target;
    if (!field.name || (!field.value && !field.validity?.badInput)) return;
    const error = validateInquiry(event.currentTarget, localDate())[field.name];
    if (error) setErrors((current) => ({ ...current, [field.name]: error }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const today = localDate();
    const validationErrors = validateInquiry(form, today);
    const firstError = Object.keys(validationErrors)[0];
    const currentRevision = ++revision.current;
    setMinimumDate(today);
    setErrors(validationErrors);
    setFeedback("");
    setCopyDraft("");

    if (firstError) {
      form.elements.namedItem(firstError).focus();
      return;
    }

    const message = buildInquiryMessage(form);
    const channel = event.nativeEvent.submitter?.value ?? "whatsapp";

    if (channel === "email") {
      const subject = encodeURIComponent("Travel quotation request");
      setFeedback("Send the draft from your email app. You can also copy the inquiry below.");
      const body = encodeURIComponent(message.replace(/\r?\n/g, "\r\n"));
      window.location.href = `mailto:${contactDetails.email}?subject=${subject}&body=${body}`;
      return;
    }

    if (channel === "whatsapp") {
      setFeedback("Send the draft in WhatsApp. If it doesn't open, use email or copy the inquiry.");
      window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
      return;
    }

    try {
      await navigator.clipboard.writeText(message);
      if (revision.current === currentRevision) setFeedback("Inquiry copied. Paste it into an email or message.");
    } catch {
      if (revision.current !== currentRevision) return;
      setCopyDraft(message);
      setFeedback("Automatic copy is unavailable. Select and copy the draft below.");
    }
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-grid">
        <div className="contact-details">
          <SectionTitle
            title="Plan your trip with us"
            text="Tell us where you want to go and who’s coming. Our team can help with rates, availability, and a plan for your group."
          />

          <address className="contact-list">
            <a href={`tel:${contactDetails.phoneRaw}`}>
              <Phone aria-hidden="true" size={19} />
              <span><small>Call or text</small>{contactDetails.phone}</span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <a href={`mailto:${contactDetails.email}`}>
              <Mail aria-hidden="true" size={19} />
              <span><small>Email</small>{contactDetails.email}</span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true" size={19} />
              <span><small>WhatsApp</small>Chat with AngelSam</span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <p>
              <MapPin aria-hidden="true" size={19} />
              <span><small>Office</small>{contactDetails.location}</span>
            </p>
          </address>
        </div>

        <form className="contact-form" id="inquiry-form" ref={formRef} noValidate onSubmit={handleSubmit} onChange={handleFormChange} onBlur={handleFieldBlur}>
          <div className="form-heading form-wide">
            <h3>Request a quote</h3>
            <p>Fields marked * are required.</p>
          </div>

          {fieldGroups.map(({ label: groupLabel, fields }) => (
            <fieldset className="form-section form-wide" key={groupLabel}>
              <legend>{groupLabel}</legend>
              <div className="form-fields">
                {fields.map(({ label, wide, name, ...props }) => {
                  const error = errors[name];
                  const field = {
                    ...props,
                    name,
                    "aria-invalid": error ? true : undefined,
                    "aria-describedby": error ? `error-${name}` : undefined,
                  };

                  return (
                    <label className={wide ? "form-wide" : undefined} key={name}>
                      <span>{label}{props.required ? " *" : ""}</span>
                      {name === "interest" ? (
                        <select {...field} value={selectedInterest} onChange={(event) => setSelectedInterest(event.target.value)}>
                          <option value="" disabled>Select a package</option>
                          {services.map((service) => <option key={service.id} value={service.id}>{service.title}</option>)}
                          <option value="custom">Custom itinerary</option>
                        </select>
                      ) : name === "message" ? (
                        <textarea {...field} rows={3} placeholder="Itinerary ideas or special requests" />
                      ) : (
                        <input {...field} min={name === "travelDate" ? minimumDate : props.min} onFocus={name === "travelDate" ? () => setMinimumDate(localDate()) : undefined} />
                      )}
                      {error ? <span className="field-error" id={`error-${name}`}>{error}</span> : null}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}

          <div className="form-wide form-send">
            <h4>Send your inquiry</h4>
            <p>Review the draft before sending it through your chosen channel.</p>
            <div className="form-actions">
              <button className="button button-primary" type="submit" name="channel" value="whatsapp">
                <MessageCircle aria-hidden="true" size={17} /> WhatsApp
              </button>
              <button className="button button-secondary" type="submit" name="channel" value="email">
                <Mail aria-hidden="true" size={17} /> Email
              </button>
              <button className="button button-secondary" type="submit" name="channel" value="copy">
                <Copy aria-hidden="true" size={17} /> Copy inquiry
              </button>
            </div>
            <p className="form-feedback" role="status">{feedback}</p>
            {copyDraft ? (
              <label className="copy-draft">
                Inquiry draft
                <textarea ref={draftRef} value={copyDraft} rows={6} readOnly />
              </label>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}

export default Contact;
