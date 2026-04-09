import React from "react";

export default function UserSidebar() {
  return (
    <div
      style={{
        width: "260px",
        background: "#1b4db7",
        color: "white",
        padding: "25px",
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        position: "fixed",
        left: 0,
        top: 0,
      }}
    >
      <h2 style={{ marginBottom: "30px", textAlign: "center" }}>User Panel</h2>

      <SidebarItem label="Profile" onClick={() => (window.location.href = "/profile")} />
      <SidebarItem label="Find Lawyer" onClick={() => (window.location.href = "/find-lawyer")} />
      <SidebarItem label="Appointments" onClick={() => (window.location.href = "/appointments")} />

      <div style={{ height: "1px", background: "#ffffff55", margin: "20px 0" }}></div>

      <SidebarItem label="Legal Chatbot" onClick={() => (window.location.href = "/chat")} />
      <SidebarItem label="Legal Information" onClick={() => (window.location.href = "/legalinfo")} />

      <div style={{ flex: 1 }}></div>

      <SidebarItem
        label="Logout"
        onClick={() => {
          alert("Logged out successfully");
          window.location.href = "/";
        }}
      />
    </div>
  );
}

function SidebarItem({ label, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        padding: "12px 15px",
        borderRadius: "8px",
        cursor: "pointer",
        marginBottom: "12px",
        transition: "0.3s",
      }}
      onMouseOver={(e) => (e.currentTarget.style.background = "#ffffff33")}
      onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}
    >
      {label}
    </div>
  );
}
