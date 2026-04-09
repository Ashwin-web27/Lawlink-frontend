// src/views/LawyerDashboard/LawyerProfile.jsx
import React, { useEffect, useState } from "react";
import { motion as Motion } from "framer-motion";
import "../../views/Home/LawDashboardExact.css";


const backendBaseUrl = "https://law-api.skyzin.com";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  specialization: "",
  experienceYears: "",
  qualifications: "",
  about: "",
  photo: "",
  city: "",
  country: "",
  experienceDetails: "",
  degree: "",
  university: "",
  startYear: "",
  endYear: "",
  newPhotoFile: null,
};

function mapProfileToForm(p) {
  if (!p) return { ...emptyForm };
  return {
    name: p.name || "",
    email: p.email || "",
    phone: p.phone || "",
    specialization: Array.isArray(p.specialization)
      ? p.specialization.join(", ")
      : p.specialization || "",
    experienceYears: p.experienceYears?.toString() || "",
    qualifications: p.qualifications || "",
    about: p.about || "",
    photo: p.photo || "",
    city: p.city || "",
    country: p.country || "",
    experienceDetails: p.experienceDetails || "",
    degree: p.degree || "",
    university: p.university || "",
    startYear: p.startYear || "",
    endYear: p.endYear || "",
    newPhotoFile: null,
  };
}

export default function LawyerProfile() {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [avatarErrored, setAvatarErrored] = useState(false);
  const [avatarVersion, setAvatarVersion] = useState(0);

  const userId = localStorage.getItem("userId");

  const getPhotoSrc = () => {
    if (photoPreview) return photoPreview;
    if (!form.photo || avatarErrored) return "/user-avatar.png";

    const normalizedPhoto = String(form.photo).replace(/\\/g, "/").trim();

    if (normalizedPhoto.startsWith("http://") || normalizedPhoto.startsWith("https://")) {
      const sep = normalizedPhoto.includes("?") ? "&" : "?";
      return `${normalizedPhoto}${sep}v=${avatarVersion}`;
    }

    if (normalizedPhoto.startsWith("/uploads/") || normalizedPhoto.startsWith("uploads/")) {
      return `${backendBaseUrl}/${normalizedPhoto.replace(/^\//, "")}?v=${avatarVersion}`;
    }

    return `${backendBaseUrl}/uploads/lawyers/${normalizedPhoto}?v=${avatarVersion}`;
  };

  const setField = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  useEffect(() => {
    async function loadProfile() {
      if (!userId) return;

      try {
        setLoading(true);

        const res = await fetch(`${backendBaseUrl}/api/lawyer/profile/${userId}`);
        const data = await res.json();

        if (data.success && data.profile) {
          setAvatarErrored(false);
          setAvatarVersion((v) => v + 1);
          setForm(mapProfileToForm(data.profile));
          setPhotoPreview(null);
        }
      } catch (err) {
        console.error("Load error:", err);
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, [userId]);

  async function saveProfile(e) {
    e.preventDefault();
    setMessage("");
    setSaving(true);

    try {
      const fd = new FormData();

      fd.append("name", form.name);
      fd.append("email", form.email);
      fd.append("phone", form.phone);
      fd.append("specialization", form.specialization);
      fd.append("experienceYears", form.experienceYears);
      fd.append("qualifications", form.qualifications);
      fd.append("about", form.about);
      fd.append("city", form.city);
      fd.append("country", form.country);
      fd.append("experienceDetails", form.experienceDetails);
      fd.append("degree", form.degree);
      fd.append("university", form.university);
      fd.append("startYear", form.startYear);
      fd.append("endYear", form.endYear);

      if (form.newPhotoFile) {
        fd.append("photo", form.newPhotoFile);
      }

      const res = await fetch(`${backendBaseUrl}/api/lawyer/profile/${userId}`, {
        method: "PUT",
        body: fd,
      });

      const data = await res.json();

      if (data.success) {
        setAvatarErrored(false);
        setAvatarVersion((v) => v + 1);
        if (data.profile) {
          setForm(mapProfileToForm(data.profile));
        }
        setPhotoPreview(null);
        setEditMode(false);
        setMessage("Profile updated successfully ✅");
        window.dispatchEvent(new Event("profile-updated"));
        setTimeout(() => setMessage(""), 2000);
      } else {
        setMessage(data.error || "Failed to update");
      }
    } catch (err) {
      console.error("Save error:", err);
      setMessage("Server error");
    } finally {
      setSaving(false);
    }
  }

  const locationLine = [form.city, form.country].filter(Boolean).join(", ") || "—";
  const specializationDisplay = form.specialization || "—";
  const experienceDisplay =
    form.experienceYears !== "" && form.experienceYears != null
      ? `${form.experienceYears} yrs experience`
      : "—";

  function getProfileCompletionPercent(f) {
    const hasPhoto = Boolean(
      (f.photo && String(f.photo).trim()) || f.newPhotoFile
    );
    const values = [
      f.name?.trim(),
      f.email?.trim(),
      f.phone?.trim(),
      f.specialization?.trim(),
      f.experienceYears !== "" && f.experienceYears != null
        ? String(f.experienceYears).trim()
        : "",
      f.qualifications?.trim(),
      f.about?.trim(),
      f.city?.trim(),
      f.country?.trim(),
      f.degree?.trim(),
      f.university?.trim(),
      f.startYear?.trim(),
      f.endYear?.trim(),
      hasPhoto,
    ];
    const filled = values.filter(Boolean).length;
    const total = values.length;
    return Math.round((filled / total) * 100);
  }

  const completionPct = getProfileCompletionPercent(form);
  const progressTierClass =
    completionPct < 40
      ? "profile-progress-tier--low"
      : completionPct <= 70
        ? "profile-progress-tier--mid"
        : "profile-progress-tier--high";

  return (
    <Motion.div
      className="lawyer-profile-motion"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="top-hero">
        <div className="top-hero-inner">
          <div className="top-hero-title">PROFILE</div>
          <div className="top-hero-contact" />
        </div>
      </div>

      {loading ? (
        <div className="lawyer-loading">Loading…</div>
      ) : (
        <div className="lawyer-profile-content">
          <div className="lawyer-profile-grid">
            {/* Left: avatar + identity */}
            <div className="profile-card profile-avatar-card card-lift">
              <div className="lawyer-avatar-ring">
                <div className="lawyer-avatar-inner">
                  <img
                    className="lawyer-avatar-img"
                    src={getPhotoSrc()}
                    alt="Lawyer"
                    onError={() => setAvatarErrored(true)}
                  />
                </div>
              </div>

              <div className="lawyer-identity">
                <div className="lawyer-identity-name">{form.name || "Your name"}</div>
                <div className="lawyer-identity-line">{form.email || "—"}</div>
                <div className="lawyer-identity-line lawyer-identity-line--muted">
                  {specializationDisplay}
                </div>
                <div className="lawyer-identity-line lawyer-identity-line--muted">
                  {experienceDisplay}
                </div>
                <div className="lawyer-identity-line lawyer-identity-line--muted">
                  {locationLine}
                </div>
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

              <div className="lawyer-avatar-actions">
                <div className="lawyer-avatar-actions-row">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => setEditMode((prev) => !prev)}
                  >
                    {editMode ? "Cancel" : "Edit Profile"}
                  </button>
                </div>
                {editMode && (
                  <div className="lawyer-avatar-actions-row">
                    <label className="lawyer-choose-photo">
                      Choose Photo
                      <input
                        type="file"
                        accept="image/*"
                        className="lawyer-sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          setAvatarErrored(false);
                          setForm((p) => ({ ...p, newPhotoFile: file }));
                          setPhotoPreview(URL.createObjectURL(file));
                        }}
                      />
                    </label>
                  </div>
                )}
              </div>
            </div>

            {/* Right: details */}
            <div className="profile-card profile-details-card card-lift">
              <div className="lawyer-details-header">
                <div>
                  <div className="lawyer-details-title">My Details</div>
                  <div className="lawyer-details-sub">
                    Manage your professional profile, credentials, and how clients see you.
                  </div>
                </div>
                {!editMode && (
                  <div className="lawyer-details-aside">Practice profile</div>
                )}
              </div>

              <form className="lawyer-details-form" onSubmit={saveProfile}>
                {/* Personal */}
                <div className="lawyer-section-block">
                  <div className="lawyer-section-label">Personal information</div>
                  {editMode ? (
                    <>
                      <div className="lawyer-form-grid-2">
                        <div className="lawyer-field-block">
                          <label className="lawyer-field-label" htmlFor="lawyer-name">
                            Name
                          </label>
                          <input
                            id="lawyer-name"
                            className="lawyer-input"
                            value={form.name}
                            onChange={setField("name")}
                          />
                        </div>
                        <div className="lawyer-field-block">
                          <label className="lawyer-field-label" htmlFor="lawyer-email">
                            Email
                          </label>
                          <input
                            id="lawyer-email"
                            type="email"
                            className="lawyer-input"
                            value={form.email}
                            onChange={setField("email")}
                          />
                        </div>
                      </div>
                      <div className="lawyer-form-grid-1">
                        <div className="lawyer-field-block">
                          <label className="lawyer-field-label" htmlFor="lawyer-phone">
                            Phone
                          </label>
                          <input
                            id="lawyer-phone"
                            className="lawyer-input"
                            value={form.phone}
                            onChange={setField("phone")}
                          />
                        </div>
                      </div>
                      <div className="lawyer-form-grid-2">
                        <div className="lawyer-field-block">
                          <label className="lawyer-field-label" htmlFor="lawyer-city">
                            City
                          </label>
                          <input
                            id="lawyer-city"
                            className="lawyer-input"
                            value={form.city}
                            onChange={setField("city")}
                          />
                        </div>
                        <div className="lawyer-field-block">
                          <label className="lawyer-field-label" htmlFor="lawyer-country">
                            Country
                          </label>
                          <input
                            id="lawyer-country"
                            className="lawyer-input"
                            value={form.country}
                            onChange={setField("country")}
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="lawyer-form-grid-2">
                        <DetailBlock label="Name" value={form.name} />
                        <DetailBlock label="Email" value={form.email} />
                      </div>
                      <div className="lawyer-form-grid-1">
                        <DetailBlock label="Phone" value={form.phone} />
                      </div>
                      <div className="lawyer-form-grid-2">
                        <DetailBlock label="City" value={form.city} />
                        <DetailBlock label="Country" value={form.country} />
                      </div>
                    </>
                  )}
                </div>

                {/* Professional */}
                <div className="lawyer-section-block">
                  <div className="lawyer-section-label">Professional information</div>
                  <div className="lawyer-form-grid-1">
                    {editMode ? (
                      <>
                        <div className="lawyer-field-block">
                          <label className="lawyer-field-label" htmlFor="lawyer-spec">
                            Specializations (comma-separated)
                          </label>
                          <input
                            id="lawyer-spec"
                            className="lawyer-input"
                            value={form.specialization}
                            onChange={setField("specialization")}
                            placeholder="e.g. Criminal, Corporate"
                          />
                        </div>
                        <div className="lawyer-form-grid-2">
                          <div className="lawyer-field-block">
                            <label className="lawyer-field-label" htmlFor="lawyer-exp-yrs">
                              Experience (years)
                            </label>
                            <input
                              id="lawyer-exp-yrs"
                              type="number"
                              min={0}
                              className="lawyer-input"
                              value={form.experienceYears}
                              onChange={setField("experienceYears")}
                            />
                          </div>
                          <div className="lawyer-field-block">
                            <label className="lawyer-field-label" htmlFor="lawyer-qual">
                              Qualifications
                            </label>
                            <input
                              id="lawyer-qual"
                              className="lawyer-input"
                              value={form.qualifications}
                              onChange={setField("qualifications")}
                            />
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="lawyer-form-grid-2">
                        <DetailBlock label="Specialization" value={specializationDisplay} />
                        <DetailBlock label="Experience (years)" value={form.experienceYears || "—"} />
                        <DetailBlock label="Qualifications" value={form.qualifications || "—"} />
                      </div>
                    )}
                  </div>
                </div>

                {/* Experience details */}
                <div className="lawyer-section-block">
                  <div className="lawyer-section-label">Experience details</div>
                  {editMode ? (
                    <textarea
                      className="lawyer-input lawyer-input--tall"
                      value={form.experienceDetails}
                      onChange={setField("experienceDetails")}
                      rows={5}
                    />
                  ) : (
                    <div className="lawyer-about-read">{form.experienceDetails || "—"}</div>
                  )}
                </div>

                {/* Education */}
                <div className="lawyer-section-block">
                  <div className="lawyer-section-label">Education</div>
                  <div className="lawyer-form-grid-2">
                    {editMode ? (
                      <>
                        <div className="lawyer-field-block">
                          <label className="lawyer-field-label" htmlFor="lawyer-degree">
                            Degree
                          </label>
                          <input
                            id="lawyer-degree"
                            className="lawyer-input"
                            value={form.degree}
                            onChange={setField("degree")}
                          />
                        </div>
                        <div className="lawyer-field-block">
                          <label className="lawyer-field-label" htmlFor="lawyer-uni">
                            University
                          </label>
                          <input
                            id="lawyer-uni"
                            className="lawyer-input"
                            value={form.university}
                            onChange={setField("university")}
                          />
                        </div>
                        <div className="lawyer-field-block">
                          <label className="lawyer-field-label" htmlFor="lawyer-start">
                            Start year
                          </label>
                          <input
                            id="lawyer-start"
                            className="lawyer-input"
                            value={form.startYear}
                            onChange={setField("startYear")}
                            placeholder="e.g. 2018"
                          />
                        </div>
                        <div className="lawyer-field-block">
                          <label className="lawyer-field-label" htmlFor="lawyer-end">
                            End year
                          </label>
                          <input
                            id="lawyer-end"
                            className="lawyer-input"
                            value={form.endYear}
                            onChange={setField("endYear")}
                            placeholder="e.g. 2021"
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        <DetailBlock label="Degree" value={form.degree} />
                        <DetailBlock label="University" value={form.university} />
                        <DetailBlock label="Start year" value={form.startYear} />
                        <DetailBlock label="End year" value={form.endYear} />
                      </>
                    )}
                  </div>
                </div>

                {/* About */}
                <div className="lawyer-section-block">
                  <div className="lawyer-section-label">About</div>
                  {editMode ? (
                    <textarea
                      className="lawyer-input lawyer-input--tall"
                      value={form.about}
                      onChange={setField("about")}
                      rows={6}
                    />
                  ) : (
                    <div className="lawyer-about-read">{form.about || "—"}</div>
                  )}
                </div>

                {editMode ? (
                  <div className="lawyer-form-actions">
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => setEditMode(false)}
                      disabled={saving}
                    >
                      Cancel
                    </button>
                    <button className="btn-primary" type="submit" disabled={saving}>
                      {saving ? "Saving…" : "Save Changes"}
                    </button>
                  </div>
                ) : (
                  <div className="lawyer-stats-row">
                    <SmallStat label="Experience" value={`${form.experienceYears || "0"} yrs`} />
                    <SmallStat label="Location" value={locationLine} />
                    <SmallStat
                      label="Fields"
                      value={
                        form.specialization
                          ? String(form.specialization).split(",").filter(Boolean).length
                          : "0"
                      }
                    />
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      )}

      {message && <div className="lawyer-toast">{message}</div>}
    </Motion.div>
  );
}

function DetailBlock({ label, value }) {
  return (
    <div className="profile-mini-card card-lift">
      <div className="lawyer-detail-label">{label}</div>
      <div className="lawyer-detail-value">{value || "—"}</div>
    </div>
  );
}

function SmallStat({ label, value }) {
  return (
    <div className="profile-mini-card card-lift">
      <div className="lawyer-detail-label">{label}</div>
      <div className="lawyer-detail-value">{value}</div>
    </div>
  );
}
