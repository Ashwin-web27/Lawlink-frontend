import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../../views/Home/LawDashboardExact.css";

import "./Sidebar.css";

export default function Sidebar({
  isOpen,
  onClose,
  mode = "docked", // "docked" | "offcanvas"
  isCollapsed = false,
  onNavigate,
}) {
  const navigate = useNavigate();
  const backendBaseUrl = "https://law-api.skyzin.com";
  const [user, setUser] = useState({
    name: "User",
    email: "",
    photo: "",
  });
  const [avatarErrored, setAvatarErrored] = useState(false);

  const getAvatarSrc = () => {
    if (!user.photo || avatarErrored) return "/user-avatar.png";
    const normalizedPhoto = String(user.photo).replace(/\\/g, "/").trim();

    if (normalizedPhoto.startsWith("http://") || normalizedPhoto.startsWith("https://")) {
      return normalizedPhoto;
    }

    if (normalizedPhoto.startsWith("/uploads/") || normalizedPhoto.startsWith("uploads/")) {
      return `${backendBaseUrl}/${normalizedPhoto.replace(/^\//, "")}`;
    }

    return `${backendBaseUrl}/uploads/user/${normalizedPhoto}`;
  };

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const res = await fetch("https://law-api.skyzin.com/api/auth/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (data.success && data.user) {
        setAvatarErrored(false);
        setUser((prev) => ({
          ...prev,
          ...data.user,
        }));
      }
    } catch (err) {
      console.error("SIDEBAR PROFILE FETCH ERROR:", err);
    }
  };

  useEffect(() => {
    fetchProfile();
    const onProfileUpdated = () => fetchProfile();
    window.addEventListener("profile-updated", onProfileUpdated);
    return () => window.removeEventListener("profile-updated", onProfileUpdated);
  }, []);

  const sidebarClassName = [
    "userSidebar",
    mode === "offcanvas" ? "userSidebar--offcanvas" : "userSidebar--docked",
    isOpen ? "userSidebar--open" : "userSidebar--closed",
    isCollapsed ? "userSidebar--collapsed" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <aside className={sidebarClassName} aria-hidden={!isOpen && mode === "offcanvas"}>
      <div className="userSidebarInner">
        {/* a) HEADER (top, includes close button for mobile) */}
        <header className="userSidebarHeader">
          <div className="userSidebarHeaderLeft" />
          <section className="userSidebarProfile" aria-label="Profile">
          <div className="lw-avatar userSidebarAvatar">
            {user.photo ? (
              <img
                src={getAvatarSrc()}
                alt="avatar"
                onError={() => setAvatarErrored(true)}
                className="userSidebarAvatarImg"
              />
            ) : (
              <div className="userSidebarAvatarFallback">
                {(user.name || "U")
                  .split(" ")
                  .map((n) => n?.[0])
                  .filter(Boolean)
                  .slice(0, 2)
                  .join("")}
              </div>
            )}
          </div>

          <div className="userSidebarProfileMeta">
            <div className="userSidebarName">{user.name}</div>
            <button
              type="button"
              className="userSidebarEdit"
              onClick={() => {
                onNavigate?.();
                navigate("/user/profile");
              }}
            >
              <span className="userSidebarEditAccent">Edit Profile</span>
            </button>
          </div>
        </section>

          <div className="userSidebarHeaderRight">
            {mode === "offcanvas" && (
              <button
                type="button"
                className="userSidebarClose"
                aria-label="Close sidebar"
                onClick={onClose}
              >
                ×
              </button>
            )}
          </div>
        </header>

        

        {/* b) PROFILE section (user photo, name, edit profile) */}
        

        <div className="userSidebarDivider" aria-hidden />

        {/* c) MENU section (navigation links, scrollable if needed) */}
        <nav className="userSidebarMenu" aria-label="User dashboard navigation">
          <SidebarLink to="/user/dashboard" label="Dashboard" 
          //icon="🏠" //
          onNavigate={onNavigate} />
          <SidebarLink to="/user/chatbot" label="Chatbot" 
          //icon="💬"//
          
           onNavigate={onNavigate} />
          <SidebarLink
            to="/user/legal-info"
            label="Legal Information"
            //icon="📚"//
            onNavigate={onNavigate}
          />
          <SidebarLink
            to="/user/contact-lawyer"
            label="Contact Lawyer"
           // icon="⚖️"//
            onNavigate={onNavigate}
          />
          <SidebarLink to="/user/messages" label="Messages" onNavigate={onNavigate} />
          <SidebarLink to="/user/profile" label="Profile" 
          //icon="👤"// 
          onNavigate={onNavigate} />
        </nav>

        <div className="userSidebarDivider" aria-hidden />

        {/* d) FOOTER (logout button fixed at bottom) */}
        <footer className="userSidebarFooter" aria-label="Sidebar actions">
          <button
            className="btn-primary userSidebarLogout"
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/logout");
            }}
            type="button"
          >
          
            <span className="userSidebarLabel">Logout</span>
            <span className="logoutIcon">➜</span>
          </button>
        </footer>
      </div>
    </aside>
  );
}

/* Sidebar Link */
function SidebarLink({ to, label, icon, onNavigate }) {
  return (
    <NavLink
      to={to}
      onClick={() => onNavigate?.()}
      title={label}
      className={({ isActive }) =>
        isActive ? "sidebar-link active-link userSidebarLink userSidebarLink--active" : "sidebar-link userSidebarLink"
      }
    >
      
      <span className="userSidebarLabel">{label}</span>
    </NavLink>
  );
}