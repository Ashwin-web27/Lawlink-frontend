// src/views/Auth/Login.jsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import "../Home/LawDashboardExact.css";
import AuthPopup from "../../components/AuthPopup";

export default function Login() {
  const [tab, setTab] = useState("user"); // user or lawyer
  const navigate = useNavigate();

  const [popup, setPopup] = useState({
  show: false,
  type: "",
  message: ""
});

  async function handleSubmit(e) {
    e.preventDefault();

    const form = new FormData(e.target);
    const email = form.get("email");
    const password = form.get("password");

    try {
      const res = await fetch("https://law-api.skyzin.com/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: tab,
          email,
          password
        })
      });

      const data = await res.json();

      if (!data.success) {
        setPopup({
  show: true,
  type: "error",
  message: data.error || "Invalid Credentials ❌"
});
        
        return;
      }

      // Save token + userId + role
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("userId", data.userId);

      // ✅ Show success popup
setPopup({
  show: true,
  type: "success",
  message: "Login Successful 🎉"
});

// ⏳ small delay for animation
setTimeout(() => {
  if (data.role === "user") {
    navigate("/user-dashboard");
  } else {
    navigate("/lawyer");
  }
}, 1500);

    } catch (_error) {
      console.error("Login error:", _error);
      setPopup({
  show: true,
  type: "server",
  message: "Server error! Try again ⚠️"
});
      
    }
  }

  async function handleGoogleSuccess(credentialResponse) {
    try {
      const credential = credentialResponse?.credential;
      if (!credential) {
        setPopup({ show: true, type: "error", message: "Google sign-in failed. Try again." });
        return;
      }

      const res = await fetch("https://law-api.skyzin.com/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential, role: tab }),
      });

      const data = await res.json();
      if (!data.success) {
        setPopup({ show: true, type: "error", message: data.error || "Google login failed" });
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("userId", data.userId);

      setPopup({ show: true, type: "success", message: "Login Successful 🎉" });

      setTimeout(() => {
        if (data.role === "user") navigate("/user-dashboard");
        else navigate("/lawyer");
      }, 1200);
    } catch (err) {
      console.error("Google login error:", err);
      setPopup({ show: true, type: "server", message: "Server error! Try again ⚠️" });
    }
  }

  return (
    <div className="law-page" style={{ minHeight: "100vh", paddingTop: 40 }}>
      <header className="law-nav">
        <div className="nav-left">
          <div className="logo-wrap">
            <img
    src="/lawlink-logo.png"
    alt="LawLink Logo"
    className="brand-logo-login"
  />
          </div>
          <div className="brand">LawLink</div>
        </div>
      </header>

      <main style={{ maxWidth: 980, margin: "0 auto", padding: 20 }}>
        <div style={{ display: "flex", gap: 28,flexWrap: "wrap"   }}>

          {/* LEFT PANEL */}
          <div
            style={{
              flex: 1,
              background: "linear-gradient(180deg,#312a27,#120c0b)",
              padding: 40,
              borderRadius: 6,
              color: "var(--text-cream)"
            }}
          >
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24 }}>
              Welcome Back
            </h2>
            <p>Please login as User or Lawyer.</p>

            <div style={{ marginTop: 18, display: "flex", gap: 8 }}>
              <button
                onClick={() => setTab("user")}
                style={{
                  background: tab === "user" ? "var(--brown)" : "rgba(255,255,255,0.06)",
                  color: tab === "user" ? "#fff" : "var(--text-cream)"
                }}
                className="btn-primary"
              >
                User
              </button>

              <button
                onClick={() => setTab("lawyer")}
                style={{
                  background: tab === "lawyer" ? "var(--brown)" : "rgba(255, 255, 255, 0.06)",
                  color: tab === "lawyer" ? "#fff" : "var(--text-cream)"
                }}
                className="btn-primary"
              >
                Lawyer
              </button>
            </div>
          </div>

          {/* RIGHT LOGIN FORM */}
          <div style={{ width: 420, background: "#fff", padding: 22, borderRadius: 4 }}>
            <h3 style={{ marginBottom: 12,color: "#744203"}}>
              {tab === "user" ? "User Login" : "Lawyer Login"}
            </h3>

            <form onSubmit={handleSubmit}>
              <input name="email" placeholder="Email" required style={inputStyle} />
              <input
                name="password"
                type="password"
                placeholder="Password"
                required
                style={inputStyle}
              />

              <div style={{ textAlign: "right", marginTop: 8 }}>
                <Link to="/forgot-password" style={{ fontSize: 13, color: "#744203" }}>
                  Forgot password?
                </Link>
              </div>

              <button
                className="btn-primary"
                style={{ width: "100%", marginTop: 16 }}
              >
                {tab === "user" ? "Login as User" : "Login as Lawyer"}
              </button>
            </form>

            <div style={{ marginTop: 14 }}>
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() =>
                  setPopup({ show: true, type: "error", message: "Google sign-in failed. Try again." })
                }
                useOneTap={false}
              />
            </div>

            <p style={{ marginTop: 12 ,color: "#744203"}}>
              Don't have an account? <Link to="/register">Register</Link>
            </p>
          </div>

        </div>
      </main>
      <AuthPopup
  show={popup.show}
  type={popup.type}
  message={popup.message}
  onClose={() => setPopup({ ...popup, show: false })}
/>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  marginTop: 10,
  border: "1px solid #efece9",
  borderRadius: 4,
  fontSize: 14
};
