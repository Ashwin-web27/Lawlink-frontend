import React from "react";
import { useNavigate } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import ServicesSection from "../../components/ServicesSection";

export default function Services() {
  const navigate = useNavigate();

  return (
    <Motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <section className="hero-section">
        <div className="hero-overlay">
          <button className="hero-cta" onClick={() => navigate("/login")}>
            Get Start
          </button>
          <h1 className="hero-title">SERVICES</h1>
          <p className="hero-sub">Explore practice areas and get step-by-step legal guidance.</p>
        </div>
      </section>

      <ServicesSection />

      <section className="testimonial">
        <div className="testimonial-inner">
          <div className="testimonial-text">
            <h2>What Our Clients Say</h2>
            <p className="sub">Trust. Clarity. Confidence.</p>
            <div className="quote-area">
              <div className="quote-mark">“</div>
              <div className="quote-text">
                We received clear guidance on what to do next, with explanations that were easy to follow.
                <div className="author">Kirsten Gutierrez</div>
                <div className="author-small">Founder K&G Company</div>
              </div>
            </div>
          </div>
          <div className="testimonial-photo"></div>
        </div>
      </section>
    </Motion.div>
  );
}

