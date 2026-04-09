// src/views/Auth/ForgotPassword.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../views/Home/LawDashboardExact.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    const trimmed = email.trim();
    if (!trimmed) {
      setError("Email is required");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(trimmed)) {
      setError("Please enter a valid email address");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("https://law-api.skyzin.com/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = await res.json().catch(() => ({}));

      if (!data.success) {
        setError(data.error || "Something went wrong. Try again.");
        return;
      }

      setSuccessMsg(
        data.message ||
          "If an account exists for this email, you will receive password reset instructions shortly."
      );
    } catch (err) {
      console.error(err);
      setError("Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="law-page"
      style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 28 }}
    >
      <div className="auth-wrap">
        <div className="auth-visual">
          <div className="auth-visual-inner">
            <h2 className="auth-visual-title">Reset your password</h2>
            <p className="auth-visual-sub">
              Enter the email associated with your account. We will send you instructions if an account
              exists.
            </p>
            <div className="auth-footer">
              Remember your password? <Link to="/login" className="ll-link">Back to login</Link>
            </div>
          </div>
        </div>

        <div className="auth-panel">
          <h3 className="auth-heading">Forgot password</h3>
          <p className="auth-sub">We will email you reset steps when available.</p>

          {successMsg ? (
            <div
              style={{
                marginBottom: 12,
                padding: "10px 12px",
                borderRadius: 10,
                background: "#dcfce7",
                color: "#166534",
                border: "1px solid #86efac",
                fontWeight: 600,
              }}
            >
              {successMsg}
            </div>
          ) : null}

          <form onSubmit={onSubmit} className="auth-form" noValidate>
            <div className="field">
              <label className="field-label">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="auth-input"
                placeholder="you@example.com"
                autoComplete="email"
                disabled={Boolean(successMsg)}
              />
              {error ? <div className="field-err">{error}</div> : null}
            </div>

            <button className="btn-cta" type="submit" disabled={loading || Boolean(successMsg)}>
              {loading ? "Sending…" : "Send reset link"}
            </button>
          </form>

          <p style={{ marginTop: 14, fontSize: 14 }}>
            <Link to="/login" className="ll-link">
              Return to login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
