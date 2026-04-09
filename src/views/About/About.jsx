import React from "react";
import { motion as Motion } from "framer-motion";

export default function About() {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <section className="hero-section">
        <div className="hero-overlay">
          <h1 className="hero-title">ABOUT US</h1>
          <p className="hero-sub">
            We help individuals and businesses understand their options with clear, actionable legal information.
          </p>
        </div>
      </section>

      <section className="testimonial">
        <div className="testimonial-inner">
          <div className="testimonial-text">
            <h2>Legal Guidance, Without the Confusion</h2>
            <p className="sub">Our mission</p>
            <div className="quote-area">
              <div className="quote-mark">“</div>
              <div className="quote-text">
                Adipiscing nam neque hendrerit nec pellentesque diam a. Varius quisque odio mauris lectus consequat sed. Pretium purus feugiat volutpat pellentesque.
                <div className="author">Law Link Team</div>
                <div className="author-small">Advisory</div>
              </div>
            </div>
          </div>
          <div className="testimonial-photo"></div>
        </div>
      </section>
    </Motion.div>
  );
}

