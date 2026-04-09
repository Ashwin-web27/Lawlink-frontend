import React, { useState } from "react";

export default function ServicesSection() {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      title: "Banking and Finance",
      desc: "Loans, compliance, and investments.",
      details: "We help with financial regulations, loan agreements, and investment compliance."
    },
    {
      title: "Family Law",
      desc: "Divorce, custody, disputes.",
      details: "Legal support for divorce, child custody, and family-related matters."
    },
    {
      title: "Business Law",
      desc: "Contracts and startups.",
      details: "Company formation, contracts, and startup legal guidance."
    },
    {
      title: "Real Estate",
      desc: "Property and land issues.",
      details: "Property disputes, documentation, and legal ownership checks."
    },
    {
      title: "Civil Law",
      desc: "General disputes.",
      details: "Handling civil disputes and legal claims effectively."
    },
    {
      title: "Corporate Law",
      desc: "Company governance.",
      details: "Corporate compliance, governance, and regulations."
    }
  ];

  return (
    <section className="services">
      <div className="services-grid">
        {services.map((s, i) => (
          <div
            className="service-card"
            key={i}
            onClick={() => setSelectedService(s)}
          >
            <div className="service-icon">⚖️</div>
            <h4>{s.title}</h4>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>

      {/* POPUP MODAL */}
      {selectedService && (
        <div className="modal-overlay" onClick={() => setSelectedService(null)}>
          <div
            className="modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>{selectedService.title}</h2>
            <p>{selectedService.details}</p>

            <button
              className="btn-primary"
              onClick={() => setSelectedService(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Existing card remains */}
      <div className="cream-card legal-advice-card">
        <div className="cream-title">Legal Advice, Made Simple</div>
        <div style={{ color: "var(--warm-gray)", fontSize: 13 }}>
          Get clear, step-by-step guidance for common legal questions.
        </div>
      </div>
    </section>
  );
}