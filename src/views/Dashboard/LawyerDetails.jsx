import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const backendBaseUrl = "https://law-api.skyzin.com";

export default function LawyerDetails() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchLawyerProfile();
  }, [id]);

  async function fetchLawyerProfile() {
    setLoading(true);
    try {
      const res = await fetch(`${backendBaseUrl}/api/lawyer/profile/${id}`);
      const data = await res.json();
      if (data.success) setProfile(data.profile || null);
    } catch (err) {
      console.error("Lawyer profile fetch error:", err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div style={{ padding: 24 }}>Loading lawyer profile...</div>;
  if (!profile) return <div style={{ padding: 24 }}>Lawyer profile not found.</div>;

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "28px 16px" }}>
      <Link to="/user/contact-lawyer" className="ll-link">
        ← Back to Contact Lawyer
      </Link>

      <div
        style={{
          marginTop: 14,
          background: "#fff",
          borderRadius: 16,
          boxShadow: "0 8px 26px rgba(18, 33, 63, 0.10)",
          padding: 24,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "140px 1fr",
            gap: 20,
            alignItems: "center",
          }}
        >
          <img
            src={
              profile.photo ? `${backendBaseUrl}/uploads/lawyers/${profile.photo}` : "/default-avatar.png"
            }
            alt={profile.name || "Lawyer"}
            style={{
              width: 130,
              height: 130,
              borderRadius: "50%",
              objectFit: "cover",
              border: "4px solid #e7ebf2",
            }}
          />

          <div>
            <h2 style={{ margin: "0 0 8px" }}>{profile.name || "Unnamed Lawyer"}</h2>
            <p style={{ margin: "4px 0", color: "#4f5d78" }}>
              <strong>Specialization:</strong> {(profile.specialization || []).join(", ") || "General Practice"}
            </p>
            <p style={{ margin: "4px 0", color: "#4f5d78" }}>
              <strong>Experience:</strong> {Number(profile.experienceYears || 0)} years
            </p>
            <p style={{ margin: "4px 0", color: "#4f5d78" }}>
              <strong>Location:</strong> 📍 {profile.city || "N/A"}, {profile.country || "N/A"}
            </p>
          </div>
        </div>

        <hr style={{ margin: "20px 0", border: "none", borderTop: "1px solid #edf1f7" }} />

        <p style={{ margin: "8px 0" }}>
          <strong>Qualifications:</strong> {profile.qualifications || "Not provided"}
        </p>
        <p style={{ margin: "8px 0" }}>
          <strong>University:</strong> {profile.university || "Not provided"}
        </p>
        <p style={{ margin: "8px 0" }}>
          <strong>Degree:</strong> {profile.degree || "Not provided"}
        </p>
        <p style={{ margin: "8px 0" }}>
          <strong>About:</strong> {profile.about || "Not provided"}
        </p>
        <p style={{ margin: "8px 0" }}>
          <strong>Experience Details:</strong> {profile.experienceDetails || "Not provided"}
        </p>

        <hr style={{ margin: "20px 0", border: "none", borderTop: "1px solid #edf1f7" }} />

        <p style={{ margin: "8px 0" }}>
          <strong>Phone:</strong> {profile.phone || "Not provided"}
        </p>
        <p style={{ margin: "8px 0" }}>
          <strong>Email:</strong> {profile.email || "Not provided"}
        </p>
      </div>
    </div>
  );
}
