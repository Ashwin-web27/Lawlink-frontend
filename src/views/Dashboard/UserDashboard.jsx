import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import "../../views/Home/LawDashboardExact.css";
import { getUserBackendURL } from "../../config/apiConfig";

const backendBaseUrl = "https://law-api.skyzin.com";

function prettyStatus(status) {
  if (!status) return "Unknown";
  return `${status.charAt(0).toUpperCase()}${status.slice(1)}`;
}

function statusStyle(status) {
  switch (status) {
    case "completed":
      return { background: "#dbeafe", color: "#1d4ed8", border: "1px solid #93c5fd" };
    case "rejected":
      return { background: "#fee2e2", color: "#b91c1c", border: "1px solid #fca5a5" };
    case "accepted":
      return { background: "#dcfce7", color: "#166534", border: "1px solid #86efac" };
    default:
      return { background: "#fef3c7", color: "#92400e", border: "1px solid #fcd34d" };
  }
}

export default function UserDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const user = {
    _id: localStorage.getItem("userId"),
    name: "User",
    email: "user@example.com",
    avatar: "/user-avatar.png"
  };

  useEffect(() => {
    fetchAppointments({ showLoader: true });

    // Keep appointment status fresh while user is logged in.
    const intervalId = window.setInterval(() => {
      fetchAppointments({ silent: true });
    }, 5000);

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        fetchAppointments({ silent: true });
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  async function fetchAppointments(options = {}) {
    const { silent = false, showLoader = false } = options;
    if (!user._id) {
      setLoading(false);
      return;
    }
    if (showLoader) setLoading(true);
    if (silent) setIsRefreshing(true);

    try {
      const res = await fetch(
        getUserBackendURL(`/appointments/user/${user._id}`)
      );
      const data = await res.json();

      if (data.success) {
        setAppointments(data.appointments);
      }
    } catch (err) {
      console.error("Error fetching appointments:", err);
    } finally {
      if (silent) setIsRefreshing(false);
      setLoading(false);
    }
  }

  return (
    <Motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      

      {/* HEADER */}
      <h1 style={{ margin: 0, fontSize: 28 }}>
        Welcome Back, {user.name} 👋
      </h1>

      {/* QUICK ACTIONS */}
      <section className="dashboard-quick-actions">

  <Link to="/user/chatbot" className="dashboard-quick-card">
    <div className="card-icon">💬</div>
    <div>
      <div className="dashboard-quick-title">Chatbot</div>
      <div className="dashboard-quick-sub">
        Ask legal questions and get guidance.
      </div>
    </div>
  </Link>

  <Link to="/user/legal-info" className="dashboard-quick-card">
    <div className="card-icon">📚</div>
    <div>
      <div className="dashboard-quick-title">Legal Information</div>
      <div className="dashboard-quick-sub">
        Browse laws, rights, and guides.
      </div>
    </div>
  </Link>

  <Link to="/user/contact-lawyer" className="dashboard-quick-card">
    <div className="card-icon">⚖️</div>
    <div>
      <div className="dashboard-quick-title">Contact Lawyer</div>
      <div className="dashboard-quick-sub">
        Find and connect with attorneys.
      </div>
    </div>
  </Link>

  <Link to="/user/profile" className="dashboard-quick-card">
    <div className="card-icon">👤</div>
    <div>
      <div className="dashboard-quick-title">Profile</div>
      <div className="dashboard-quick-sub">
        View and manage your account.
      </div>
    </div>
  </Link>

</section>

      {/* APPOINTMENTS */}
      <section className="dashboard-section" style={{ marginTop: 22 }}>
        <div className="dashboard-section-head">
          <h2 className="dashboard-section-title">Your Appointments</h2>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {isRefreshing ? (
              <span style={{ fontSize: 12, color: "#6b7280" }}>Updating...</span>
            ) : null}
            <Link to="/user/contact-lawyer" className="dashboard-primary-btn">
              New Appointment
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="dashboard-empty">Loading...</div>
        ) : appointments.length === 0 ? (
          <div className="dashboard-empty">You have no appointments yet.</div>
        ) : (
          <div className="dashboard-appointments">
            {appointments.map((appt) => (
              <div key={appt._id} className="dashboard-appointment-card">
                <div className="dashboard-appointment-top">
                  <div>
                    <div className="dashboard-appointment-label">Lawyer</div>
                    <div
                      className="dashboard-appointment-value"
                      style={{ display: "flex", alignItems: "center", gap: 10 }}
                    >
                      <img
                        src={
                          appt?.lawyer?.photo
                            ? `${backendBaseUrl}/uploads/lawyers/${appt.lawyer.photo}`
                            : "/default-avatar.png"
                        }
                        alt={appt?.lawyer?.name || "Lawyer"}
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: "50%",
                          objectFit: "cover",
                          border: "2px solid #e5e7eb",
                        }}
                        onError={(e) => {
                          e.currentTarget.src = "/default-avatar.png";
                        }}
                      />
                      <span>{appt?.lawyer?.name || "Lawyer"}</span>
                    </div>
                  </div>

                  <div className="dashboard-status" style={statusStyle(appt.status)}>
                    {prettyStatus(appt.status)}
                  </div>
                </div>

                <div className="dashboard-appointment-meta">
                  <div>
                    <strong>Date:</strong> {new Date(appt.date).toLocaleDateString()}
                  </div>
                  <div>
                    <strong>Time:</strong> {appt.time}
                  </div>
                </div>

                {appt.message && (
                  <div className="dashboard-appointment-message">
                    <strong>Message:</strong> {appt.message}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </Motion.div>
  );
}