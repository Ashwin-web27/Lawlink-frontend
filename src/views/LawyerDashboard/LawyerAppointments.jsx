import React, { useEffect, useMemo, useRef, useState } from "react";

const backendBaseUrl = "https://law-api.skyzin.com";

function statusMeta(status) {
  switch (status) {
    case "pending":
      return { badgeBg: "#fff5cc", badgeText: "#8a6d00", badgeBorder: "#f6d365" }; // yellow
    case "accepted":
      return { badgeBg: "#d4f8d3", badgeText: "#15803d", badgeBorder: "#22c55e" }; // green
    case "rejected":
      return { badgeBg: "#ffd4d4", badgeText: "#b91c1c", badgeBorder: "#ef4444" }; // red
    case "completed":
      return { badgeBg: "#d4e2ff", badgeText: "#1d4ed8", badgeBorder: "#3b82f6" }; // blue
    default:
      return { badgeBg: "#f3f4f6", badgeText: "#374151", badgeBorder: "#e5e7eb" };
  }
}

function formatStatusLabel(status) {
  switch (status) {
    case "pending":
      return "Pending";
    case "accepted":
      return "Accepted";
    case "rejected":
      return "Rejected";
    case "completed":
      return "Completed";
    default:
      return status || "Unknown";
  }
}

export default function LawyerAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("All");
  const [updatingId, setUpdatingId] = useState(null);

  const [toastMessage, setToastMessage] = useState(null);
  const toastTimerRef = useRef(null);
  const lawyerId = localStorage.getItem("userId");

  // Fetch appointments for this lawyer
  useEffect(() => {
    async function load() {
      if (!lawyerId) return;
      setLoading(true);

      try {
        const res = await fetch(
          `${backendBaseUrl}/api/appointments/lawyer/${lawyerId}`
        );
        const data = await res.json();

        if (data.success) {
          setAppointments(data.appointments);
        }
      } catch (err) {
        console.error("Error loading appointments:", err);
      }

      setLoading(false);
    }

    load();
  }, [lawyerId]);

  const tabToStatus = useMemo(
    () => ({
      All: null,
      Pending: "pending",
      Accepted: "accepted",
      Rejected: "rejected",
      Completed: "completed",
    }),
    []
  );

  const visibleAppointments = useMemo(() => {
    const wanted = tabToStatus[activeTab] ?? null;
    if (!wanted) return appointments;
    return appointments.filter((a) => a.status === wanted);
  }, [activeTab, appointments, tabToStatus]);

  const groupedAppointments = useMemo(() => {
    const groups = new Map();

    for (const appt of visibleAppointments) {
      const userObj = appt?.userId && typeof appt.userId === "object" ? appt.userId : null;
      const userKey = userObj?._id || String(appt?.userId || appt?._id || "unknown");
      if (!groups.has(userKey)) {
        groups.set(userKey, {
          user: userObj,
          appointments: [],
        });
      }
      groups.get(userKey).appointments.push(appt);
    }

    const getTime = (a) =>
      new Date(a?.createdAt || `${a?.date || ""} ${a?.time || ""}`).getTime() || 0;

    return Array.from(groups.values())
      .map((g) => {
        const sorted = [...g.appointments].sort((a, b) => getTime(b) - getTime(a));
        return {
          user: g.user,
          appointments: sorted,
          latestAppointment: sorted[0],
          count: sorted.length,
        };
      })
      .sort((a, b) => {
        const ta = new Date(a.latestAppointment?.createdAt || 0).getTime() || 0;
        const tb = new Date(b.latestAppointment?.createdAt || 0).getTime() || 0;
        return tb - ta;
      });
  }, [visibleAppointments]);

  function notify(message) {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastMessage(message);
    toastTimerRef.current = setTimeout(() => setToastMessage(null), 2400);
  }

  // Update appointment status
  async function updateStatus(id, status, toastText) {
    setUpdatingId(id);
    try {
      const res = await fetch(
        `${backendBaseUrl}/api/appointments/update/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status })
        }
      );

      const data = await res.json();
      if (data.success) {
        // Update UI
        setAppointments((prev) =>
          prev.map((appt) =>
            appt._id === id ? { ...appt, status } : appt
          )
        );
        if (toastText) notify(toastText);
      } else {
        alert(data.error);
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div className="lw-appointments-page">
      <style>{`
        .lw-appointments-page { padding: 18px 8px; max-width: 1100px; margin: 0 auto; }
        .lw-appt-tabs { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; margin-top: 10px; margin-bottom: 16px; }
        .lw-appt-tab {
          appearance: none;
          border: 1px solid rgba(15, 23, 42, 0.12);
          background: #fff;
          color: #0f172a;
          padding: 8px 14px;
          border-radius: 999px;
          font-weight: 800;
          font-size: 13px;
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease, transform 0.15s ease;
        }
        .lw-appt-tab:hover { transform: translateY(-1px); border-color: rgba(15, 23, 42, 0.22); }
        .lw-appt-tab--active { background: #eef2ff; border-color: rgba(79, 70, 229, 0.45); color: #3730a3; }

        .lw-appt-list { display: flex; flex-direction: column; gap: 14px; }

        .lw-appt-card {
          background: #fff;
          border-radius: 14px;
          box-shadow: 0 6px 18px rgba(18, 33, 63, 0.07);
          padding: 16px 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          border: 1px solid rgba(15, 23, 42, 0.06);
          transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
        }
        .lw-appt-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 14px 34px rgba(18, 33, 63, 0.12);
          border-color: rgba(79, 70, 229, 0.18);
        }

        .lw-appt-left { flex: 0 0 auto; }
        .lw-appt-avatar-wrap { position: relative; width: 48px; height: 48px; }
        .lw-appt-avatar {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid rgba(15, 23, 42, 0.08);
          background: #f3f4f6;
        }
        .lw-appt-count-badge {
          position: absolute;
          right: -6px;
          top: -6px;
          min-width: 20px;
          height: 20px;
          padding: 0 6px;
          border-radius: 999px;
          background: #2563eb;
          color: #fff;
          font-size: 11px;
          font-weight: 800;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 2px solid #fff;
        }

        .lw-appt-center { flex: 1 1 auto; min-width: 0; }
        .lw-appt-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
        .lw-appt-client-name { font-weight: 900; font-size: 16px; color: #0f172a; }
        .lw-appt-date { margin-top: 4px; color: #6b7280; font-size: 12px; }
        .lw-appt-caseType { margin-top: 6px; color: #334155; font-size: 13px; font-weight: 700; }
        .lw-appt-message {
          margin-top: 8px;
          color: #475569;
          font-size: 13px;
          line-height: 1.35;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .lw-appt-listing {
          margin-top: 10px;
          border-top: 1px dashed rgba(15, 23, 42, 0.12);
          padding-top: 10px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .lw-appt-item {
          font-size: 12px;
          color: #334155;
          line-height: 1.4;
        }

        .lw-status-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 900;
          padding: 5px 10px;
          border-radius: 999px;
          border: 1px solid transparent;
          white-space: nowrap;
        }

        .lw-appt-actions { flex: 0 0 auto; display: flex; flex-direction: column; align-items: flex-end; gap: 10px; }
        .lw-action-row { display: flex; gap: 10px; flex-wrap: wrap; justify-content: flex-end; }

        .lw-outline-btn {
          appearance: none;
          background: transparent;
          border-radius: 999px;
          padding: 8px 14px;
          font-weight: 900;
          font-size: 13px;
          cursor: pointer;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
          border: 2px solid transparent;
        }
        .lw-outline-btn:hover { transform: translateY(-1px); box-shadow: 0 10px 20px rgba(15, 23, 42, 0.08); }
        .lw-outline-btn:disabled { opacity: 0.65; cursor: not-allowed; transform: none; box-shadow: none; }

        .lw-toast {
          position: fixed;
          top: 18px;
          right: 18px;
          z-index: 9999;
          background: rgba(17, 24, 39, 0.95);
          color: white;
          padding: 12px 14px;
          border-radius: 12px;
          box-shadow: 0 16px 40px rgba(0,0,0,0.25);
          font-weight: 800;
          font-size: 14px;
          animation: lwToastIn 0.2s ease-out;
          max-width: 420px;
        }
        @keyframes lwToastIn { from { opacity: 0; transform: translateY(-6px);} to { opacity: 1; transform: translateY(0);} }

        @media (max-width: 720px) {
          .lw-appt-card { flex-direction: column; align-items: flex-start; }
          .lw-appt-actions { width: 100%; align-items: flex-start; }
          .lw-action-row { justify-content: flex-start; }
          .lw-appt-top { width: 100%; }
        }
      `}</style>

      {toastMessage && <div className="lw-toast">{toastMessage}</div>}

      <h2 className="cream-title" style={{ marginBottom: 8 }}>
        Your Appointments
      </h2>

      <div className="lw-appt-tabs" role="tablist" aria-label="Appointment status filters">
        {["All", "Pending", "Accepted", "Rejected", "Completed"].map((t) => (
          <button
            key={t}
            type="button"
            className={`lw-appt-tab ${activeTab === t ? "lw-appt-tab--active" : ""}`}
            onClick={() => setActiveTab(t)}
            role="tab"
            aria-selected={activeTab === t}
          >
            {t}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="cream-card" style={{ marginTop: 12 }}>
          <p>Loading appointments...</p>
        </div>
      ) : groupedAppointments.length === 0 ? (
        <div className="cream-card" style={{ marginTop: 12 }}>
          <p>No appointments yet</p>
        </div>
      ) : (
        <div className="lw-appt-list">
          {groupedAppointments.map((group) => {
            const a = group.latestAppointment;
            const client = group.user;
            const clientName = client?.name || "Client";
            const clientPhoto = client?.photo || "";
            const meta = statusMeta(a.status);
            const caseType = a.caseType || a.case || "";

            return (
              <div key={client?._id || a._id} className="lw-appt-card">
                <div className="lw-appt-left">
                  <div className="lw-appt-avatar-wrap">
                    <img
                      src={
                        clientPhoto
                          ? `${backendBaseUrl}/uploads/user/${clientPhoto}`
                          : "/user-avatar.png"
                      }
                      alt={clientName}
                      className="lw-appt-avatar"
                      onError={(e) => {
                        e.currentTarget.src = "/user-avatar.png";
                      }}
                    />
                    <span className="lw-appt-count-badge">{group.count}</span>
                  </div>
                </div>

                <div className="lw-appt-center">
                  <div className="lw-appt-top">
                    <div style={{ minWidth: 0 }}>
                      <div className="lw-appt-client-name">{clientName}</div>
                      <div className="lw-appt-date">
                        {a.date} • {a.time}
                      </div>
                    </div>

                    <span
                      className="lw-status-badge"
                      style={{
                        background: meta.badgeBg,
                        color: meta.badgeText,
                        borderColor: meta.badgeBorder,
                      }}
                    >
                      {formatStatusLabel(a.status)}
                    </span>
                  </div>

                  {caseType ? <div className="lw-appt-caseType">Case: {caseType}</div> : null}
                  <div className="lw-appt-listing">
                    {group.appointments.map((item) => (
                      <div key={item._id} className="lw-appt-item">
                        <strong>{item.date}</strong> • {item.time} - {item.message || "No message"}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lw-appt-actions">
                  {a.status === "pending" ? (
                    <div className="lw-action-row">
                      <button
                        type="button"
                        className="lw-outline-btn"
                        disabled={updatingId === a._id}
                        onClick={() =>
                          updateStatus(a._id, "rejected", "Appointment rejected")
                        }
                        style={{ borderColor: "#ef4444", color: "#b91c1c" }}
                      >
                        Reject
                      </button>
                      <button
                        type="button"
                        className="lw-outline-btn"
                        disabled={updatingId === a._id}
                        onClick={() =>
                          updateStatus(a._id, "accepted", "Appointment accepted")
                        }
                        style={{ borderColor: "#3b82f6", color: "#1d4ed8" }}
                      >
                        Accept
                      </button>
                    </div>
                  ) : null}

                  {a.status === "accepted" ? (
                    <div className="lw-action-row">
                      <button
                        type="button"
                        className="lw-outline-btn"
                        disabled={updatingId === a._id}
                        onClick={() =>
                          updateStatus(a._id, "completed", "Appointment completed")
                        }
                        style={{ borderColor: "#22c55e", color: "#166534" }}
                      >
                        Mark Completed
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
