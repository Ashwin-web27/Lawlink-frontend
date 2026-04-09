import React, { useEffect, useMemo, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../../views/Home/LawDashboardExact.css";
import "./LawyerSidebar.css";

export default function LawyerSidebar({
  isOpen,
  onClose,
  mode = "docked", // "docked" | "offcanvas"
  isCollapsed = false,
  onNavigate,
}) {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    photo: "",
  });

  useEffect(() => {
    const userId = localStorage.getItem("userId");

    async function fetchProfile() {
      try {
        if (!userId) return;
        const res = await fetch(`https://law-api.skyzin.com/api/lawyer/profile/${userId}`);
        const data = await res.json();

        if (data.success && data.profile) {
          setUser(data.profile);
        }
      } catch (err) {
        console.error("Sidebar profile error:", err);
      }
    }

    fetchProfile();
    const handleUpdate = () => fetchProfile();
    window.addEventListener("profile-updated", handleUpdate);
    return () => window.removeEventListener("profile-updated", handleUpdate);
  }, []);

  const initials = useMemo(() => {
    return (user.name || "L")
      .split(" ")
      .map((n) => n?.[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("");
  }, [user.name]);

  const sidebarClassName = [
    "lawyerSidebar",
    mode === "offcanvas" ? "lawyerSidebar--offcanvas" : "lawyerSidebar--docked",
    isOpen ? "lawyerSidebar--open" : "lawyerSidebar--closed",
    isCollapsed ? "lawyerSidebar--collapsed" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const linkClass = ({ isActive }) =>
    isActive ? "lawyer-link active-link lawyer-link--active" : "lawyer-link";

  return (
    <aside className={sidebarClassName} aria-hidden={!isOpen && mode === "offcanvas"}>
      <div className="lawyerSidebarInner">
        <div className="lawyerSidebarProfile">
          <div className="lw-avatar lawyerSidebarAvatar">
            {user.photo ? (
              <img
                src={`https://law-api.skyzin.com/uploads/lawyers/${user.photo}`}
                alt="avatar"
                className="lawyerSidebarAvatarImg"
              />
            ) : (
              <div className="lawyerSidebarAvatarFallback">{initials}</div>
            )}
          </div>

          <div className="lawyerSidebarProfileMeta">
            <div className="lawyerSidebarName">{user.name || "Lawyer"}</div>
            <button
              type="button"
              className="lawyerSidebarEdit"
              onClick={() => {
                onNavigate?.();
                navigate("/lawyer/profile");
              }}
            >
              Advocate • <span className="lawyerSidebarEditAccent">Edit Profile</span>
            </button>
          </div>
          <header className="lawyerSidebarHeader">
  {mode === "offcanvas" && (
    <button
      type="button"
      className="lawyerSidebarClose"
      onClick={onClose}
    >
      ×
    </button>
  )}
</header>

        </div>
        
<div className="lawyerSidebarDivider" />

        
        

        <nav className="lawyer-nav lawyerSidebarNav" aria-label="Lawyer dashboard navigation">
          <NavLink
            to="/lawyer"
            end
            className={linkClass}
            onClick={() => onNavigate?.()}
            title="Dashboard"
          >{
            /*
            <span className="lawyerSidebarIcon" aria-hidden>
              🏠
            </span>
            */
          }
            <span className="lawyerSidebarLabel">Dashboard</span>
          </NavLink>
          <NavLink
            to="/lawyer/appointments"
            className={linkClass}
            onClick={() => onNavigate?.()}
            title="Appointments"
          >{/*
            <span className="lawyerSidebarIcon" aria-hidden>
              📅
            </span>
            */}
            <span className="lawyerSidebarLabel">Appointments</span>
          </NavLink>
          <NavLink
            to="/lawyer/messages"
            className={linkClass}
            onClick={() => onNavigate?.()}
            title="Messages"
          >
            <span className="lawyerSidebarLabel">Messages</span>
          </NavLink>
          <NavLink
            to="/lawyer/chatbot"
            className={linkClass}
            onClick={() => onNavigate?.()}
            title="AI Chat"
          >{/*
            <span className="lawyerSidebarIcon" aria-hidden>
              🤖
            </span>
            */}
            <span className="lawyerSidebarLabel">AI Chat</span>
          </NavLink>
          <NavLink
            to="/lawyer/profile"
            className={linkClass}
            onClick={() => onNavigate?.()}
            title="Profile"
          >{/*
            <span className="lawyerSidebarIcon" aria-hidden>
              👤
            </span>*/
          }
            <span className="lawyerSidebarLabel">Profile</span>
          </NavLink>
        </nav>

        <div className="lawyerSidebarFooter">
          <div className="lawyerSidebarDivider" />
          <button
            className="btn-primary lawyerSidebarLogout"
            onClick={() => {
              localStorage.removeItem("userId");
              navigate("/logout");
            }}
            type="button"
          >
            
            <span className="lawyerSidebarLabel">Logout</span>
            <span className="logoutIcon">➜</span>
          </button>
          
        </div>
      </div>
    </aside>
  );
}
