import React from "react";

export default function ContactSection() {
  return (
    <section className="contact-section">
      <div className="contact-left">
        <div className="shield" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path
              d="M12 2l7 3v6c0 5-5 10-7 11-2-1-7-6-7-11V5z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>
        </div>
        <h3>Request A Free Consultation</h3>
        <p className="contact-desc">
          Share your query and we’ll connect you with the right guidance.
        </p>
      </div>

      <div className="contact-form">
        <form>
          <div className="row">
            <input placeholder="Your Name" />
            <input placeholder="Your Phone" />
          </div>
          <div className="row">
            <input placeholder="Your Email" className="full" />
            <select defaultValue="General">
              <option value="General">General</option>
              <option value="Civil">Civil</option>
              <option value="Family">Family</option>
              <option value="Corporate">Corporate</option>
            </select>
          </div>
          <input placeholder="Subject" />
          <textarea placeholder="Message"></textarea>
          <div className="form-action">
            <button
              className="btn-primary"
              type="button"
              onClick={() => alert("Message sent (placeholder)")}
            >
              Request consultation
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

