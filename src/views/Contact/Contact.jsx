import React from "react";
import { motion as Motion } from "framer-motion";
import ContactSection from "../../components/ContactSection";
import { useNavigate } from "react-router-dom";

export default function Contact() {
  const navigate = useNavigate();

  return (
    <Motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <section className="hero-section">
        <div className="hero-overlay">
          <button className="hero-cta" onClick={() => navigate("/login")}>
            Get Start
          </button>
          <h1 className="hero-title">CONTACT US</h1>
          <p className="hero-sub">
            Send your question and we’ll help you find a clear next step.
          </p>
        </div>
      </section>

      <ContactSection />

      <section className="cta-bar">
        <h3>Need legal advice today?</h3>
        <button className="btn-primary small" onClick={() => navigate("/login")}>
          Ask an expert
        </button>
      </section>
    </Motion.div>
  );
}

