import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "../../views/Home/LawDashboardExact.css";
import "./LawyerHome.css";

export default function LawyerHome() {
  const navigate = useNavigate();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 style={{ fontFamily: "Playfair Display" }}>Welcome, Lawyer</h1>
      <p>Manage your appointments and communicate with clients.</p>

      <motion.div
        className="lawyer-home-card-grid"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.2 },
          },
        }}
      >
        <motion.div
          className="cream-card small stats-card lawyer-home-stat-card"
          onClick={() => navigate("/lawyer/appointments")}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
        >
          <h3 className="cream-title">
            <span className="lawyer-home-card-icon" aria-hidden>
              📅
            </span>
            <span className="cream-title-text">Upcoming Appointments</span>
          </h3>
          <p>View all your scheduled client meetings.</p>
        </motion.div>

        <motion.div
          className="cream-card small stats-card lawyer-home-stat-card"
          onClick={() => navigate("/lawyer/chatbot")}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
        >
          <h3 className="cream-title">
            <span className="lawyer-home-card-icon" aria-hidden>
              🤖
            </span>
            <span className="cream-title-text">AI Legal Assistant</span>
          </h3>
          <p>Use AI to analyse queries based on Indian Law.</p>
        </motion.div>

        <motion.div
          className="cream-card small stats-card lawyer-home-stat-card"
          onClick={() => navigate("/lawyer/messages")}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
        >
          <h3 className="cream-title">
            <span className="lawyer-home-card-icon" aria-hidden>
              💬
            </span>
            <span className="cream-title-text">Messages</span>
          </h3>
          <p>View messages from clients.</p>
        </motion.div>
      </motion.div>

      <div className="lawyer-home-recent">
        <h3 className="lawyer-home-recent-title">Recent Activity</h3>

        <div className="lawyer-home-activity-list">
          <div className="cream-card">
            <p>
              <span className="lawyer-home-card-icon" aria-hidden>
                ✔
              </span>
              <span>New client request received</span>
            </p>
          </div>

          <div className="cream-card">
            <p>
              <span className="lawyer-home-card-icon" aria-hidden>
                📅
              </span>
              <span>Appointment scheduled for tomorrow</span>
            </p>
          </div>

          <div className="cream-card">
            <p>
              <span className="lawyer-home-card-icon" aria-hidden>
                ⚖️
              </span>
              <span>Case &quot;Property Dispute&quot; updated</span>
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
