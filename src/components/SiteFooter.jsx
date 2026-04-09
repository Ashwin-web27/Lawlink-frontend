import React from "react";

export default function SiteFooter() {
  return (
    <footer className="law-footer">
      <div className="footer-grid">
        <div>
          <div className="foot-title">LAWLINK</div>
          <p className="foot-desc">
            AI-Powered Legal Assistance Platform.
          </p>
          <button className="footer-btn">
      Final Year Engineering Project
    </button>
  
        </div>

        <div>
          <div className="foot-title">Project Team</div>
          <p className="foot-desc">
      LawLink Development Group <br />
      BE Computer Engineering <br />
      Batch 2025–2026 <br />
      <i>Under Guidance: Prof. Prachi More Mam</i>
    </p>
        </div>

        

        <div>
          <div className="foot-title">Technology & Features</div>
          <ul>
           <li>RAG-Based Legal Retrieval System</li>
    <li>LLM-Powered Legal Assistance (LLM v6)</li>
    <li>AI Chatbot for Legal Queries</li>
    <li>Secure Lawyer–Client Communication</li>
    <li>Real-time Appointment & Case Tracking</li>
          </ul>
        </div>
      </div>

      
    </footer>
  );
}

