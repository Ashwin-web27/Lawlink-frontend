import React from "react";

export default function ChatBubble({ sender, text }) {
  return (
    <div
      style={{
        margin: "10px",
        padding: "12px",
        background: sender === "user" ? "#1b4db7" : "#e5e5e5",
        color: sender === "user" ? "#fff" : "#000",
        borderRadius: "12px",
        maxWidth: "70%",
        alignSelf: sender === "user" ? "flex-end" : "flex-start",
      }}
    >
      {text}
    </div>
  );
}
