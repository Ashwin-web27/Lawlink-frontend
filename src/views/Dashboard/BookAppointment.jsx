// src/views/Dashboard/BookAppointment.jsx
import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function BookAppointment() {
  const { lawyerId } = useParams();
  const navigate = useNavigate();

  const [lawyer, setLawyer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);
  const [form, setForm] = useState({
    date: "",
    time: "",
    message: ""
  });

  useEffect(() => {
    if (!lawyerId) return;
    fetchLawyer();
  }, [lawyerId]);

  async function fetchLawyer() {
    setLoading(true);
    try {
      const res = await fetch(`https://law-api.skyzin.com/api/lawyer/profile/${lawyerId}`);
      const data = await res.json();
      if (data.success) {
        setLawyer(data.profile);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  function setField(k) {
    return (e) => setForm(f => ({ ...f, [k]: e.target.value }));
  }

  async function handleBook(e) {
    e.preventDefault();

    if (!form.date || !form.time) {
      alert("Please select date and time.");
      return;
    }

    setSaving(true);
    try {
      const userId = localStorage.getItem("userId");
      const payload = {
        userId,
        lawyerId: lawyer.userId || lawyer._id,
        date: form.date,
        time: form.time,
        message: form.message
      };

      const res = await fetch("https://law-api.skyzin.com/api/appointments/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (data.success) {
        // Show a toast for 2–3 seconds, then navigate (no page reload).
        setToast({
          type: "success",
          message: "Successfully booked appointment meeting with lawyer.",
        });

        if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
        toastTimerRef.current = setTimeout(() => {
          setToast(null);
          navigate("/user/dashboard");
        }, 2500);
      } else {
        alert(data.error || "Failed to book appointment.");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setSaving(false);
    }
  }

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  return (
    <div style={{ padding: 28 }}>
      {toast && (
        <div
          role="status"
          aria-live="polite"
          style={{
            position: "fixed",
            top: 18,
            right: 18,
            zIndex: 9999,
            padding: "12px 14px",
            borderRadius: 12,
            background: "#16a34a",
            color: "#fff",
            boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
            maxWidth: 360,
            fontSize: 14,
            opacity: 0.98,
          }}
        >
          {toast.message}
        </div>
      )}

      <h2>Book Appointment</h2>

      {loading ? (
        <div>Loading lawyer…</div>
      ) : !lawyer ? (
        <div>Lawyer not found</div>
      ) : (
        <div style={{ maxWidth: 780 }}>
          <div className="cream-card" style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <img
              src={
                lawyer.photo
                  ? `https://law-api.skyzin.com/uploads/lawyers/${lawyer.photo}`
                  : "/default-avatar.png"
              }
              alt="avatar"
              style={{ width: 88, height: 88, borderRadius: "50%", objectFit: "cover" }}
            />
            <div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{lawyer.name}</div>
              <div style={{ color: "#666" }}>{(lawyer.specialization || []).join(", ")}</div>
              <div style={{ color: "#666", marginTop: 6 }}>{lawyer.barAssociation}</div>
            </div>
          </div>

          <form onSubmit={handleBook} style={{ marginTop: 18 }}>
            <div className="two-col">
              <div className="field">
                <label>Date</label>
                <input type="date" value={form.date} onChange={setField("date")} className="auth-input" />
              </div>
              <div className="field">
                <label>Time</label>
                <input type="time" value={form.time} onChange={setField("time")} className="auth-input" />
              </div>
            </div>

            <div className="field" style={{ marginTop: 12 }}>
              <label>Message / Reason (optional)</label>
              <textarea value={form.message} onChange={setField("message")} className="auth-input" rows={4} />
            </div>

            <div style={{ marginTop: 12 }}>
              <button className="btn-cta" type="submit" disabled={saving}>
                {saving ? "Booking…" : "Book Appointment"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
