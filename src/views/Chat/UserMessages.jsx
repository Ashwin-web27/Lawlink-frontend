import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import "./chat.css";

const API_BASE_URL = "https://law-api.skyzin.com";

export default function UserMessages() {
  const navigate = useNavigate();

  const currentUser = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  }, []);

  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  function getCurrentUserId() {
    return currentUser?._id || currentUser?.userId || currentUser?.id || localStorage.getItem("userId") || "";
  }

  function getUnreadCount(conversation) {
    const n = Number(
      conversation?.unreadCount ??
        conversation?.unread ??
        conversation?.notifications ??
        0
    );
    if (!Number.isFinite(n) || n <= 0) return 0;
    return Math.floor(n);
  }

  useEffect(() => {
    const userId = getCurrentUserId();
    if (!userId) return undefined;
    const socket = io(API_BASE_URL, { transports: ["websocket"] });
    socket.emit("addUser", userId);

    const handleReceiveMessage = (payload) => {
      const incomingConversationId = payload?.conversationId;
      if (!incomingConversationId) return;
      setConversations((prev) =>
        prev
          .map((c) => {
            const conversationId = c?._id || c?.conversationId || c?.id;
            if (String(conversationId) !== String(incomingConversationId)) return c;
            return {
              ...c,
              updatedAt: payload?.createdAt || new Date().toISOString(),
              unreadCount: Number(payload?.unreadCount ?? c?.unreadCount ?? 0),
              unread: Number(payload?.unreadCount ?? c?.unread ?? 0),
              notifications: Number(payload?.unreadCount ?? c?.notifications ?? 0),
              lastMessage: {
                ...(c?.lastMessage || {}),
                text: payload?.text || c?.lastMessage?.text || "",
                createdAt: payload?.createdAt || c?.lastMessage?.createdAt,
                senderId: payload?.senderId || c?.lastMessage?.senderId,
              },
            };
          })
          .sort((a, b) => new Date(b?.updatedAt || 0) - new Date(a?.updatedAt || 0))
      );
    };

    socket.on("receiveMessage", handleReceiveMessage);
    return () => {
      socket.off("receiveMessage", handleReceiveMessage);
      socket.disconnect();
    };
  }, [currentUser?._id, currentUser?.userId, currentUser?.id]);

  function getLastMessagePreview(conversation) {
    const text =
      conversation?.lastMessage?.text ||
      conversation?.lastMessage?.message ||
      conversation?.latestMessage?.text ||
      conversation?.latestMessage?.message ||
      conversation?.message?.text ||
      conversation?.message ||
      conversation?.text ||
      "";

    const cleaned = String(text).trim();
    return cleaned || "Chat";
  }

  function getConversationTimeLabel(conversation) {
    const raw =
      conversation?.lastMessage?.createdAt ||
      conversation?.latestMessage?.createdAt ||
      conversation?.message?.createdAt ||
      conversation?.updatedAt ||
      conversation?.createdAt;
    if (!raw) return "Yesterday";

    const date = new Date(raw);
    if (Number.isNaN(date.getTime())) return "Yesterday";

    const now = new Date();
    const sameDay =
      now.getFullYear() === date.getFullYear() &&
      now.getMonth() === date.getMonth() &&
      now.getDate() === date.getDate();
    if (sameDay) {
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }

    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    const isYesterday =
      yesterday.getFullYear() === date.getFullYear() &&
      yesterday.getMonth() === date.getMonth() &&
      yesterday.getDate() === date.getDate();
    if (isYesterday) return "Yesterday";

    return date.toLocaleDateString([], { day: "2-digit", month: "short" });
  }

  useEffect(() => {
    async function loadConversations() {
      const userId = getCurrentUserId();
      if (!userId) {
        setError("Missing logged-in user id. Please login again.");
        return;
      }

      setLoading(true);
      setError("");
      try {
        const res = await axios.get(`${API_BASE_URL}/api/conversations/${userId}`);
        const data = res.data;
        const list = Array.isArray(data) ? data : data?.conversations || [];
        setConversations(list);
      } catch (err) {
        console.error("Load conversations error:", err);
        setError("Failed to load conversations.");
      } finally {
        setLoading(false);
      }
    }

    loadConversations();
  }, [currentUser?._id, currentUser?.userId, currentUser?.id]);

  const filteredConversations = useMemo(() => {
    const q = search.trim().toLowerCase();
    const onlyLawyerConversations = conversations.filter((c) => c?.user?.role === "lawyer");
    if (!q) return onlyLawyerConversations;
    return onlyLawyerConversations.filter((c) => String(c?.user?.name || "").toLowerCase().includes(q));
  }, [conversations, search]);

  return (
    <div className="inboxPage userInboxPage">
      <h2 className="inboxTitle">Messages</h2>
      <div className="inboxSearchWrap">
        <input
          type="text"
          className="inboxSearchInput"
          placeholder="Search lawyer by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="inboxList">
        {loading ? <div style={{ color: "#64708a" }}>Loading conversations...</div> : null}
        {error ? <div style={{ color: "#c62828" }}>{error}</div> : null}
        {filteredConversations.length === 0 && !loading ? (
          <div style={{ color: "#64708a" }}>No conversations yet.</div>
        ) : null}

        {filteredConversations.map((c) => {
          const conversationId = c?._id || c?.conversationId || c?.id;
          const unreadCount = getUnreadCount(c);
          const previewText = getLastMessagePreview(c);
          const timeText = getConversationTimeLabel(c);
          const participant = c?.user;
          return (
            <div
              key={conversationId}
              className="chat-item"
              role="button"
              tabIndex={0}
              onClick={() =>
                navigate(`/user/chat/${conversationId}`, {
                  state: { lawyer: participant },
                })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  navigate(`/user/chat/${conversationId}`, {
                    state: { lawyer: participant },
                  });
                }
              }}
            >
              <div className="left">
                <img
                  className="avatar"
                  src={participant?.photo || "/default-avatar.png"}
                  alt={participant?.name || "Lawyer"}
                />
              </div>

              <div className="middle">
                <h4 className="name">{participant?.name || "Lawyer"}</h4>
                <p className="message">{previewText}</p>
              </div>

              <div className="right">
                <span className="time">{timeText}</span>
                <span className="badge">{unreadCount > 99 ? "99+" : unreadCount}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

