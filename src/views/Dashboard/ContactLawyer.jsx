import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const backendBaseUrl = "https://law-api.skyzin.com";

export default function ContactLawyer() {
  const navigate = useNavigate();
  const [lawyers, setLawyers] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [creatingConversationFor, setCreatingConversationFor] = useState(null);

  const currentUser = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  }, []);

  function getCurrentUserId() {
    return currentUser?._id || localStorage.getItem("userId") || null;
  }

  function getConversationIdFromResponse(payload) {
    return (
      payload?.conversationId ||
      payload?.id ||
      payload?._id ||
      payload?.conversation?._id ||
      payload?.conversation?.id ||
      payload?.data?.conversationId ||
      payload?.data?.id ||
      payload?.data?._id ||
      payload?.data?.conversation?._id
    );
  }

  useEffect(() => {
    fetchLawyers();
  }, []);

  async function fetchLawyers() {
    setLoading(true);
    try {
      const res = await axios.get(`${backendBaseUrl}/api/lawyer/list`);
      const data = res.data;
      if (data.success) setLawyers(data.lawyers || []);
    } catch (err) {
      console.error("Fetch lawyers error:", err);
    } finally {
      setLoading(false);
    }
  }

  async function startChat(lawyer) {
    const userId = getCurrentUserId();
    // Most backends expect lawyer auth/user id, not profile document id.
    const lawyerId = lawyer?.userId || lawyer?._id;
    if (!userId) {
      console.error("Missing current user id in localStorage");
      return;
    }
    if (!lawyerId) {
      console.error("Missing lawyer id on selected card", lawyer);
      return;
    }

    setCreatingConversationFor(lawyerId);
    try {
      const res = await axios.post(`${backendBaseUrl}/api/conversations`, {
        userId,
        lawyerId,
      });
      const data = res.data || {};
      const conversationId = getConversationIdFromResponse(data);
      if (!conversationId) {
        console.error("conversationId missing in response:", data);
        return;
      }

      navigate(`/user/chat/${conversationId}`, {
        state: {
          lawyer: {
            id: lawyerId,
            name: lawyer?.name || "Lawyer",
            photo: lawyer?.photo ? `${backendBaseUrl}/uploads/lawyers/${lawyer.photo}` : "/default-avatar.png",
          },
        },
      });
    } catch (err) {
      console.error("Create conversation error:", err);
    } finally {
      setCreatingConversationFor(null);
    }
  }

  const specializations = useMemo(() => {
    const dynamicSpecs = lawyers
      .flatMap((l) => l.specialization || [])
      .map((s) => String(s).trim())
      .filter(Boolean);
    return ["All", ...Array.from(new Set(dynamicSpecs))];
  }, [lawyers]);

  const visible = lawyers.filter((l) => {
    const matchFilter =
      !filter || filter === "All"
        ? true
        : (l.specialization || []).map((s) => s.toLowerCase()).includes(filter.toLowerCase());

    const matchSearch = String(l.name || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchFilter && matchSearch;
  });

  const pageStyles = {
    wrapper: {
      maxWidth: 1180,
      margin: "0 auto",
      padding: "28px 16px 34px",
    },
    heading: {
      marginBottom: 18,
      color: "#111827",
      letterSpacing: "0.2px",
    },
    toolbar: {
      display: "flex",
      flexWrap: "wrap",
      gap: 12,
      alignItems: "center",
      padding: 12,
      borderRadius: 14,
      background: "#ffffff",
      border: "1px solid #e5e7eb",
      boxShadow: "0 8px 20px rgba(15, 23, 42, 0.05)",
    },
    searchInput: {
      minWidth: 260,
      flex: "1 1 280px",
      borderRadius: 10,
      border: "1px solid #d1d5db",
      padding: "11px 12px",
      outline: "none",
      fontSize: 14,
    },
    grid: {
      marginTop: 24,
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
      gap: 18,
    },
    card: {
      padding: 18,
      borderRadius: 16,
      background: "#ffffff",
      border: "1px solid #e5e7eb",
      boxShadow: "0 12px 30px rgba(15, 23, 42, 0.06)",
      transition: "transform 0.2s ease, box-shadow 0.2s ease",
    },
    topRow: {
      display: "flex",
      gap: 12,
      alignItems: "center",
      marginBottom: 12,
    },
    avatar: {
      width: 64,
      height: 64,
      borderRadius: "50%",
      objectFit: "cover",
      border: "2px solid #e5e7eb",
      flexShrink: 0,
    },
    name: {
      margin: 0,
      fontSize: 20,
      fontWeight: 700,
      color: "#111827",
      lineHeight: 1.2,
    },
    subtitle: {
      margin: "6px 0 0",
      color: "#6b7280",
      fontSize: 14,
      fontWeight: 500,
    },
    metaRow: {
      display: "flex",
      justifyContent: "space-between",
      gap: 10,
      marginBottom: 10,
      color: "#374151",
      fontSize: 14,
    },
    chipWrap: {
      display: "flex",
      gap: 8,
      flexWrap: "wrap",
      marginBottom: 14,
    },
    chip: {
      background: "#f3f4f6",
      border: "1px solid #e5e7eb",
      color: "#374151",
      borderRadius: 999,
      padding: "4px 10px",
      fontSize: 12,
      fontWeight: 600,
    },
    buttonRow: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 10,
      marginTop: 8,
    },
    primaryBtn: {
      textAlign: "center",
      background: "#E6F9F0",
      color: "#15803D",
      border: "none",
      borderRadius: 10,
      fontWeight: 600,
      fontSize: 14,
      padding: "10px 12px",
      textDecoration: "none",
      cursor: "pointer",
    },
    detailsLink: {
      display: "inline-block",
      marginTop: 12,
      color: "#0f766e",
      fontWeight: 600,
      fontSize: 14,
      textDecoration: "none",
    },
    emptyState: {
      padding: 18,
      borderRadius: 12,
      textAlign: "center",
      border: "1px solid #e5e7eb",
      background: "#ffffff",
      color: "#4b5563",
    },
  };

  return (
    <div style={pageStyles.wrapper}>
      <h2 style={pageStyles.heading}>Find a Lawyer</h2>

      <div
        className="search-bar"
        style={pageStyles.toolbar}
      >
        <input
          className="search-input"
          placeholder="Search lawyer by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={pageStyles.searchInput}
        />

        <label className="filter-label">Specialization</label>
        <select className="filter-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
          {specializations.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <button onClick={fetchLawyers} className="btn-primary">
          Refresh
        </button>
      </div>

      <div
        style={pageStyles.grid}
      >
        {loading ? (
          <div>Loading lawyers...</div>
        ) : visible.length === 0 ? (
          <div style={pageStyles.emptyState}>No lawyers found for this filter.</div>
        ) : (
          visible.map((l) => (
            <div
              key={l._id}
              style={pageStyles.card}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 16px 34px rgba(15, 23, 42, 0.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 12px 30px rgba(15, 23, 42, 0.06)";
              }}
            >
              <div style={pageStyles.topRow}>
                <img
                  src={l.photo ? `${backendBaseUrl}/uploads/lawyers/${l.photo}` : "/default-avatar.png"}
                  alt={l.name || "Lawyer"}
                  style={pageStyles.avatar}
                />
                <div style={{ minWidth: 0 }}>
                  <h3 style={pageStyles.name}>{l.name || "Unnamed Lawyer"}</h3>
                  <p style={pageStyles.subtitle}>
                    {(l.specialization || []).slice(0, 2).join(" • ") || "General Practice"}
                  </p>
                </div>
              </div>

              <div style={pageStyles.metaRow}>
                <span>{Number(l.experienceYears || 0)}+ years experience</span>
                <span>
                  {l.city || "N/A"}, {l.country || "N/A"}
                </span>
              </div>

              <div style={pageStyles.chipWrap}>
                {(l.specialization || []).length ? (
                  (l.specialization || []).slice(0, 5).map((spec) => (
                    <span key={`${l._id}-${spec}`} style={pageStyles.chip}>
                      {spec}
                    </span>
                  ))
                ) : (
                  <span style={pageStyles.chip}>General Practice</span>
                )}
              </div>

              <div style={pageStyles.buttonRow}>
                <Link to={`/user/book-appointment/${l.userId || l._id}`} style={pageStyles.primaryBtn}>
                  Book
                </Link>
                <button
                  type="button"
                  style={{
                    ...pageStyles.primaryBtn,
                    opacity: creatingConversationFor === (l.userId || l._id) ? 0.75 : 1,
                    cursor: creatingConversationFor === (l.userId || l._id) ? "not-allowed" : "pointer",
                  }}
                  onClick={() => startChat(l)}
                  disabled={creatingConversationFor === (l.userId || l._id)}
                >
                  {creatingConversationFor === (l.userId || l._id) ? "Opening..." : "Chat with Lawyer"}
                </button>
              </div>
              <Link to={`/user/lawyer/${l._id}`} style={pageStyles.detailsLink}>
                View Details
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
