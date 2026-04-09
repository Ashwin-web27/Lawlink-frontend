import React from "react";
import { useNavigate } from "react-router-dom";
import SiteFooter from "../../components/SiteFooter";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="law-page">
      <section className="hero-section">
        <div className="hero-overlay">
          {/* Hero badge */}
          

          {/* Main hero heading */}
          <h1 className="hero-brand">
            <img
    src="/lawlink-logo.png"
    alt="LawLink Logo"
    className="brand-logo"
  />
  <span className="brand-law">LAW</span>
  <span className="brand-link">LINK</span>
</h1>

<p className="hero-sub">
  AI-powered legal assistance for contracts, disputes, and everyday questions —
  designed for individuals and businesses who need fast, reliable legal help.
</p>

          <div className="hero-badge">⚖️ AI-Powered Legal Platform</div>

          {/* CTA buttons */}
          <div className="hero-actions">
            <button
              className="hero-primary-btn"
              onClick={() => navigate("/login")}
            >
              Get started 
            </button>

            
          </div>
        </div>
      </section>
{/* FEATURES / SERVICES */}
<section className="features">
  <h2 className="features-title">Our Services</h2>

  <div className="features-grid">
    <div className="feature-card">
      <div className="feature-icon">⚖️</div>
      <h4>Legal Consultation</h4>
      <p>Connect with experienced lawyers for expert legal advice.</p>
    </div>

    <div className="feature-card">
      <div className="feature-icon">📄</div>
      <h4>Contract Review</h4>
      <p>Get your documents reviewed quickly and securely.</p>
    </div>

    <div className="feature-card">
      <div className="feature-icon">🤖</div>
      <h4>AI Legal Assistant</h4>
      <p>Ask legal questions and get instant AI-powered guidance.</p>
    </div>

    <div className="feature-card">
      <div className="feature-icon">📊</div>
      <h4>Case Tracking</h4>
      <p>Track your legal cases and appointments in one place.</p>
    </div>
  </div>
</section>
      {/* CTA BAR */}
      <section className="cta-bar">
        <h3>Have Legal Questions? Ask Our Experts!</h3>
        <button className="btn-primary small" onClick={() => navigate("/login")}>
          Ask an expert
        </button>
      </section>

      {/* TESTIMONIAL */}
      <section className="testimonial">
        <div className="testimonial-inner">
          <div className="testimonial-text">
            <h2>What Our Client Says</h2>
            <p className="sub">Our Testimonials</p>

            <div className="quote-area">
              <div className="quote-mark">“</div>
              <div className="quote-text">
                LawLink made it incredibly easy to connect with verified lawyers. The process was smooth, fast, and completely transparent. I got expert advice within minutes.
                <div className="author">Ashwin /Akash /swaroop /Aditya</div>
                <div className="author-small">Final Year Project</div>
              </div>
            </div>
          </div>

          <div className="testimonial-photo"></div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
