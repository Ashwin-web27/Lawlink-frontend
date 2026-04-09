import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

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
        {/* Quick Stats */}
        <motion.div 
  style={{ marginTop: 30, display: "flex", gap: 20 }}
  initial="hidden"
  animate="visible"
  variants={{
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.2 }
    }
  }}
>
  
  
</motion.div>

        <motion.div 
  style={{ marginTop: 30, display: "flex", gap: 20 }}
  initial="hidden"
  animate="visible"
  variants={{
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.2 }
    }
  }}
>

  <motion.div 
  className="cream-card small stats-card"
  onClick={() => navigate("/lawyer/appointments")}
  variants={{
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }}
>
    <h3 className="cream-title">📅 Upcoming Appointments</h3>
    <p>View all your scheduled client meetings.</p>
  </motion.div>

  <motion.div 
  className="cream-card small stats-card"
  onClick={() => navigate("/lawyer/chatbot")}
  variants={{
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }}
>


    <h3 className="cream-title">🤖 AI Legal Assistant</h3>
    <p>Use AI to analyse queries based on Indian Law.</p>
  </motion.div>
  <motion.div 
  className="cream-card small stats-card"
  onClick={() => navigate("/lawyer/messages")}
  variants={{
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }}
>


    <h3 className="cream-title">💬 Messages</h3>
    <p>View messages form clients</p>
  </motion.div>
</motion.div>

{/* Recent Activity */}
<div style={{ marginTop: 40 }}>
  <h3 style={{ marginBottom: 15 }}>Recent Activity</h3>

  <div className="cream-card">
    <p>✔ New client request received</p>
  </div>

  <div className="cream-card" style={{ marginTop: 10 }}>
    <p>📅 Appointment scheduled for tomorrow</p>
  </div>

  <div className="cream-card" style={{ marginTop: 10 }}>
    <p>⚖️ Case "Property Dispute" updated</p>
  </div>
</div>
    </motion.div>
  );
}
