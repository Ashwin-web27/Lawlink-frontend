// src/views/Auth/Register.jsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import "../../views/Home/LawDashboardExact.css";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
    role: "user",

    // Lawyer fields
    specialization: "",
    experienceYears: "",
    qualifications: "",
    barAssociation: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const setField = (k) => (e) =>
    setForm((p) => ({ ...p, [k]: e.target.value }));

  function validate() {
    const err = {};

    if (!form.name.trim()) err.name = "Full name is required";
    if (!form.email.trim()) err.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email))
      err.email = "Invalid email";

    if (!form.phone.trim()) err.phone = "Phone number required";
    if (!form.password) err.password = "Password required";
    else if (form.password.length < 6)
      err.password = "Minimum 6 characters required";

    if (form.confirm !== form.password)
      err.confirm = "Passwords do not match";

    // Lawyer-only validation
    if (form.role === "lawyer") {
      if (!form.specialization.trim())
        err.specialization = "Select specialization";
      if (!form.experienceYears.trim())
        err.experienceYears = "Experience required";
      if (isNaN(Number(form.experienceYears)))
        err.experienceYears = "Must be a valid number";
      if (!form.qualifications.trim())
        err.qualifications = "Qualifications required";
      if (!form.barAssociation.trim())
        err.barAssociation = "Bar Association Number required";
    }

    return err;
  }

  async function onSubmit(e) {
    e.preventDefault();

    const v = validate();
    setErrors(v);
    if (Object.keys(v).length > 0) return;

    setLoading(true);
    setSuccessMsg("");

    try {
      const res = await fetch("https://law-api.skyzin.com/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      setLoading(false);

      if (!data.success) {
        alert(data.error);
        return;
      }

      setSuccessMsg("Account created successfully.");

      // 🚀 No more PUT request here!
      // Backend already creates lawyer profile automatically.
      window.setTimeout(() => {
        navigate("/login");
      }, 1200);

    } catch (err) {
      console.error(err);
      setLoading(false);
      alert("Server error");
    }
  }

  async function handleGoogleSuccess(credentialResponse) {
    try {
      const credential = credentialResponse?.credential;
      if (!credential) {
        alert("Google sign-in failed. Try again.");
        return;
      }

      const res = await fetch("https://law-api.skyzin.com/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential, role: form.role }),
      });
      const data = await res.json();

      if (!data.success) {
        alert(data.error || "Google sign-in failed");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("userId", data.userId);

      if (data.role === "user") navigate("/user-dashboard");
      else navigate("/lawyer");
    } catch (err) {
      console.error("Google signup error:", err);
      alert("Server error");
    }
  }

  return (
    <div className="law-page" style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 28 }}>
      <div className="auth-wrap">

        {/* LEFT PANEL */}
        <div className="auth-visual">
          <div className="auth-visual-inner">
            <h2 className="auth-visual-title">Welcome to Law Link</h2>
            <p className="auth-visual-sub">Register as a User or a Lawyer.</p>

            <div className="auth-footer">
              Already have an account? <Link to="/login" className="ll-link">Login</Link>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="auth-panel">

          <h3 className="auth-heading">Create Account</h3>
          <p className="auth-sub">Choose your account type</p>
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

            {/* NAME + PHONE */}
            <div className="two-col">
              <div className="field">
                <label className="field-label">Full Name</label>
                <input value={form.name} onChange={setField("name")} className="auth-input" />
                {errors.name && <div className="field-err">{errors.name}</div>}
              </div>

              <div className="field">
                <label className="field-label">Phone</label>
                <input value={form.phone} onChange={setField("phone")} className="auth-input" />
                {errors.phone && <div className="field-err">{errors.phone}</div>}
              </div>
            </div>

            {/* EMAIL */}
            <div className="field">
              <label className="field-label">Email</label>
              <input value={form.email} onChange={setField("email")} className="auth-input" />
              {errors.email && <div className="field-err">{errors.email}</div>}
            </div>

            {/* PASSWORD */}
            <div className="two-col">
              <div className="field">
                <label className="field-label">Password</label>
                <input type="password" value={form.password} onChange={setField("password")} className="auth-input" />
                {errors.password && <div className="field-err">{errors.password}</div>}
              </div>

              <div className="field">
                <label className="field-label">Confirm Password</label>
                <input type="password" value={form.confirm} onChange={setField("confirm")} className="auth-input" />
                {errors.confirm && <div className="field-err">{errors.confirm}</div>}
              </div>
            </div>

            {/* ROLE SELECTION */}
            <div className="field">
              <label className="field-label">Register As</label>
              <div className="role-row">
                <button type="button" className={`role-pill ${form.role === "user" ? "active" : ""}`} onClick={() => setForm((p) => ({ ...p, role: "user" }))}>
                  User
                </button>

                <button type="button" className={`role-pill ${form.role === "lawyer" ? "active" : ""}`} onClick={() => setForm((p) => ({ ...p, role: "lawyer" }))}>
                  Lawyer
                </button>
              </div>
            </div>

            {/* LAWYER FIELDS */}
            {form.role === "lawyer" && (
              <>

                <div className="field">
                  <label className="field-label">Specialization</label>
                  <select value={form.specialization} onChange={setField("specialization")} className="auth-input">
                    <option value="">Select Specialization</option>
                    <option value="Criminal">Criminal</option>
                    <option value="Family">Family</option>
                    <option value="Corporate">Corporate</option>
                    <option value="Civil">Civil</option>
                    <option value="Property">Property</option>
                    <option value="Cyber">Cyber</option>
                    <option value="Labour">Labour</option>
                    <option value="Tax">Tax</option>
                  </select>
                  {errors.specialization && <div className="field-err">{errors.specialization}</div>}
                </div>

                <div className="two-col">
                  <div className="field">
                    <label className="field-label">Years of Experience</label>
                    <input value={form.experienceYears} onChange={setField("experienceYears")} className="auth-input" />
                    {errors.experienceYears && <div className="field-err">{errors.experienceYears}</div>}
                  </div>

                  <div className="field">
                    <label className="field-label">Qualifications</label>
                    <input value={form.qualifications} onChange={setField("qualifications")} className="auth-input" />
                    {errors.qualifications && <div className="field-err">{errors.qualifications}</div>}
                  </div>
                </div>

                <div className="field">
                  <label className="field-label">Bar Association Number</label>
                  <input value={form.barAssociation} onChange={setField("barAssociation")} className="auth-input" />
                  {errors.barAssociation && <div className="field-err">{errors.barAssociation}</div>}
                </div>
              </>
            )}

            <button className="btn-cta" type="submit" disabled={loading}>
              {loading ? "Creating…" : "Create Account"}
            </button>

            <div className="auth-google-section">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => alert("Google sign-in failed. Try again.")}
                useOneTap={false}
              />
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}
