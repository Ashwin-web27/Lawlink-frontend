// src/views/Dashboard/UserProfile.jsx
import React, { useState } from "react";
import { motion as Motion } from "framer-motion";
import "../../views/Home/LawDashboardExact.css";
import "./UserProfile.css";
import { useEffect } from "react";


/*
  Unique profile design:
  - Left large avatar card with gradient ring
  - Right details card with clean typographic layout
  - Edit toggle to switch between read/edit modes
  - Reuses theme variables from LawDashboardExact.css
*/

export default function UserProfile() {
  const [editMode, setEditMode] = useState(false);
  const [profile, setProfile] = useState({
 });
  const [avatarErrored, setAvatarErrored] = useState(false);
  const [avatarVersion, setAvatarVersion] = useState(0);
  const backendBaseUrl = "https://law-api.skyzin.com";
  const [message, setMessage] = useState("");

  async function fetchProfile() {
    try {
      const res = await fetch("https://law-api.skyzin.com/api/auth/profile", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setAvatarErrored(false);
        setAvatarVersion((prev) => prev + 1);
        setProfile(data.user);
      }
    } catch (err) {
      console.error(err);
    }
  }

  const getPhotoSrc = () => {
    if (profile.photoPreview) return profile.photoPreview;
    if (!profile.photo || avatarErrored) return "/user-avatar.png";

    const normalizedPhoto = String(profile.photo).replace(/\\/g, "/").trim();

    if (normalizedPhoto.startsWith("http://") || normalizedPhoto.startsWith("https://")) {
      return `${normalizedPhoto}${normalizedPhoto.includes("?") ? "&" : "?"}v=${avatarVersion}`;
    }

    if (normalizedPhoto.startsWith("/uploads/") || normalizedPhoto.startsWith("uploads/")) {
      return `${backendBaseUrl}/${normalizedPhoto.replace(/^\//, "")}?v=${avatarVersion}`;
    }

    return `${backendBaseUrl}/uploads/user/${normalizedPhoto}?v=${avatarVersion}`;
  };
  useEffect(() => {
    // defer to avoid setState-in-effect lint rule
    setTimeout(() => {
      fetchProfile();
    }, 0);
  }, []);

  const save = async (e) => {
  e.preventDefault();
  const token = localStorage.getItem("token");

  try {
    if (profile.photoFile) {
      const photoData = new FormData();
      photoData.append("photo", profile.photoFile);

      const photoRes = await fetch("https://law-api.skyzin.com/api/auth/profile/photo", {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: photoData
      });

      const photoResult = await photoRes.json();
      if (!photoResult.success) {
        setMessage(photoResult.error || "Photo upload failed");
        return;
      }
    }

    const res = await fetch("https://law-api.skyzin.com/api/auth/profile", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
        address: profile.address,
        bio: profile.bio
      })
    });

    const data = await res.json();

    if (data.success) {
  setAvatarErrored(false);
  setAvatarVersion(prev => prev + 1);
  setProfile({
    ...data.user,
    photoFile: null,
    photoPreview: ""
  });
  fetchProfile();
  window.dispatchEvent(new Event("profile-updated"));
  setEditMode(false);

  setMessage("Profile updated successfully ✅");

  setTimeout(() => {
    setMessage("");
  }, 2000);
}
  } catch (err) {
    console.error(err);
  }
};

  function getProfileCompletionPercent(p) {
    const hasPhoto = Boolean(
      (p.photo && String(p.photo).trim()) ||
        p.photoFile ||
        p.photoPreview
    );
    const values = [
      p.name?.trim(),
      p.email?.trim(),
      p.phone?.trim(),
      p.address?.trim(),
      p.bio?.trim(),
      hasPhoto,
    ];
    const filled = values.filter(Boolean).length;
    const total = values.length;
    return Math.round((filled / total) * 100);
  }

  const completionPct = getProfileCompletionPercent(profile);
  const progressTierClass =
    completionPct < 40
      ? "profile-progress-tier--low"
      : completionPct <= 70
        ? "profile-progress-tier--mid"
        : "profile-progress-tier--high";

  return (
    <Motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      style={{ minHeight: "100vh" }}
    >
        {/* top hero bar */}
        <div className="top-hero">
          <div className="top-hero-inner">
            <div className="top-hero-title">PROFILE</div>
            <div className="top-hero-contact" />
          </div>
        </div>

        {/* content wrapper */}
        <div style={{ padding: "28px 28px 60px 28px", maxWidth: 1100, margin: "0 auto" }}>
          <div className="split-layout">

            {/* Left: Avatar card (unique) */}
            <div className="profile-card profile-avatar-card card-lift split-left">
              <div style={{
                width: 170,
                height: 170,
                borderRadius: 20,
                padding: 6,
                background: "linear-gradient(135deg, rgba(107,75,57,0.18), rgba(255,255,255,0.04))",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
              }}>
                <div style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 14,
                  overflow: "hidden",
                  background: "#f6f3f0",
                  display: "grid",
                  placeItems: "center"
                }}>
                  {/* avatar image (fallback initials) */}
                  <img
                  src={getPhotoSrc()}
  alt="avatar"
  onError={() => setAvatarErrored(true)}
  style={{ width: "100%", height: "100%", objectFit: "cover" }}
/>
{editMode && (
  <input
    type="file"
    accept="image/*"
    onChange={(e) => {
      const selected = e.target.files?.[0];
      if (!selected) return;

      setAvatarErrored(false);
      setProfile(p => ({
        ...p,
        photoFile: selected,
        photoPreview: URL.createObjectURL(selected)
      }));
    }}
  />
)}
                  <div style={{
                    position: "absolute",
                    fontSize: 36,
                    fontWeight: 800,
                    color: "rgba(34,26,23,0.55)"
                  }}>
                    
                  </div>
                </div>
              </div>

              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: "var(--muted-dark)" }}>{profile.name}</div>
                <div style={{ marginTop: 6, color: "var(--warm-gray)", fontSize: 13 }}>{profile.email}</div>
              </div>

              <div
                className={`profile-progress-container ${progressTierClass}`}
                style={{ "--profile-progress-pct": `${completionPct}%` }}
              >
                <div className="profile-progress-text">
                  <span>Profile Completion:</span>
                  <span className="profile-progress-label">{completionPct}%</span>
                </div>
                <div className="profile-progress-bar" aria-hidden>
                  <div className="profile-progress-fill" />
                </div>
                {completionPct < 100 && (
                  <p className="profile-progress-hint">
                    Complete your profile to improve visibility
                  </p>
                )}
              </div>

              <div style={{ width: "100%", display: "flex", gap: 8,  }}>
                <button className="btn-primary" style={{ flex: 1 }} onClick={() => setEditMode(prev => !prev)}>
                  {editMode ? "Cancel" : "Edit Profile"}
                </button>
                {editMode && (
  <div style={{ display: "flex", gap: 10 }}>
    
    

    {/* White Card Upload Button */}
    <label
      style={{
        flex: 1,
        background: "rgba(255, 255, 255, 0.1)",
        color: "#2B2B2B",
        borderRadius: 12,
        padding: "10px 14px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        fontWeight: 500,
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        transition: "all 0.3s ease"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      Choose Photo
      <input
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={(e) => {
          const selected = e.target.files?.[0];
          if (!selected) return;

          setAvatarErrored(false);
          setProfile(p => ({
            ...p,
            photoFile: selected,
            photoPreview: URL.createObjectURL(selected)
          }));
        }}
      />
    </label>

  </div>
)}
                
              </div>
            </div>

            {/* Right: Details card */}
            <div className="profile-card profile-details-card card-lift split-right">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: "var(--muted-dark)", fontWeight: 700 }}>My Details</div>
                  <div style={{ marginTop: 8, color: "var(--warm-gray)", fontSize: 13 }}>
                    Manage your personal information and contact details.
                  </div>
                </div>

                {!editMode && (
                  <div style={{ color: "var(--light-beige)", fontSize: 12 }}>Member since 2025</div>
                )}
              </div>

              <form onSubmit={save} style={{ marginTop: 18, display: "grid", gap: 12 }}>
                {/* Name & Email (display or edit) */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  {editMode ? (
                    <>
                      <input value={profile.name} onChange={(e) => setProfile(p => ({ ...p, name: e.target.value }))} />
                      <input value={profile.email} onChange={(e) => setProfile(p => ({ ...p, email: e.target.value }))} />
                    </>
                  ) : (
                    <>
                      <DetailBlock label="Name" value={profile.name} />
                      <DetailBlock label="Email" value={profile.email} />
                    </>
                  )}
                </div>

                {/* Phone & Address */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12 }}>
                  {editMode ? (
                    <>
                      <input value={profile.phone} onChange={(e) => setProfile(p => ({ ...p, phone: e.target.value }))} placeholder="Phone" />
                      <input value={profile.address} onChange={(e) => setProfile(p => ({ ...p, address: e.target.value }))} placeholder="Address" />
                    </>
                  ) : (
                    <>
                      <DetailBlock label="Phone" value={profile.phone} />
                      <DetailBlock label="Address" value={profile.address} />
                    </>
                  )}
                </div>

                {/* Bio */}
                <div>
                  {editMode ? (
                    <textarea value={profile.bio} onChange={(e) => setProfile(p => ({ ...p, bio: e.target.value }))} style={{ minHeight: 120 }} />
                  ) : (
                    <>
                      <div style={{ fontSize: 12, color: "var(--warm-gray)", marginBottom: 6 }}>About</div>
                      <div style={{ color: "var(--muted-dark)" }}>{profile.bio}</div>
                    </>
                  )}
                </div>

                {/* actions row */}
                {editMode ? (
                  <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
                    <button type="button" className="icon-btn" onClick={() => setEditMode(false)}>Cancel</button>
                    <button className="btn-primary" type="submit">Save Changes</button>
                  </div>
                ) : (
                  <div style={{ display: "flex", gap: 12, marginTop: 6 }}>
                    <SmallStat label="Requests" value="2" />
                    <SmallStat label="Active" value="Yes" />
                    <SmallStat label="Verified" value="No" />
                  </div>
                )}
              </form>

            </div>
          </div>

          
        </div>
        {message && (
  <div style={{
    position: "fixed",
    top: 20,
    right: 20,
    background: "#2c2321",
    color: "#fff",
    padding: "12px 18px",
    borderRadius: 8,
    boxShadow: "0 5px 20px rgba(0,0,0,0.3)",
    zIndex: 999
  }}>
    {message}
  </div>
)}
    </Motion.div>
  );
}

/* small presentational components */

function DetailBlock({ label, value }) {
  return (
    <div className="profile-mini-card card-lift">
      <div style={{ fontSize: 12, color: "var(--warm-gray)" }}>{label}</div>
      <div style={{ fontWeight: 700, color: "var(--muted-dark)" }}>{value}</div>
    </div>
  );
}

function SmallStat({ label, value }) {
  return (
    <div className="profile-mini-card card-lift" style={{ flex: 1 }}>
      <div style={{ fontSize: 12, color: "var(--warm-gray)" }}>{label}</div>
      <div style={{ fontWeight: 700, color: "var(--muted-dark)" }}>{value}</div>
    </div>
  );
}
