import React, { useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { io } from "socket.io-client";
import "./chat.css";

const API_BASE_URL = "https://law-api.skyzin.com";

function normalizeId(value) {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (typeof value === "object") {
    if (value._id) return String(value._id);
    if (value.id) return String(value.id);
  }
  return String(value);
}

function formatTime(d) {
  try {
    return new Date(d).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } catch {
    return "";
  }
}

function formatSeenTime(d) {
  if (!d) return "";
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return "";
  const diff = Date.now() - date.getTime();
  if (diff >= 0 && diff < 60 * 1000) return "Seen just now";
  return `Seen ${date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
}

function resolvePhotoUrl(photo) {
  if (!photo) return "/default-avatar.png";
  if (photo.startsWith("http://") || photo.startsWith("https://") || photo.startsWith("data:")) return photo;
  return `${API_BASE_URL}/uploads/lawyers/${photo}`;
}

export default function LawyerChat() {
  const { conversationId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const bottomRef = useRef(null);
  const socketRef = useRef(null);

  const currentUser = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  }, []);

  const user = location.state?.user || {
    name: "User",
    photo: "/default-avatar.png",
  };
  const receiverId = useMemo(
    () => normalizeId(user?._id || user?.id || user?.userId),
    [user]
  );
  const [headerPhoto, setHeaderPhoto] = useState(resolvePhotoUrl(user.photo));

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [seenAt, setSeenAt] = useState("");

  const currentUserId = useMemo(
    () => normalizeId(currentUser?._id || currentUser?.userId || currentUser?.id || localStorage.getItem("userId")),
    [currentUser]
  );

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  useEffect(() => {
    async function loadMessages() {
      if (!conversationId) return;
      setLoading(true);
      try {
        const res = await axios.get(`${API_BASE_URL}/api/messages/${conversationId}`);
        const data = res.data;
        const list = Array.isArray(data) ? data : data?.messages || [];
        setMessages(list);
      } catch (err) {
        console.error("Load messages error:", err);
        setError("Failed to load messages.");
      } finally {
        setLoading(false);
      }
    }

    loadMessages();
  }, [conversationId]);

  useEffect(() => {
    async function markAsRead() {
      if (!conversationId || !currentUserId) return;
      try {
        const res = await axios.patch(`${API_BASE_URL}/api/conversations/${conversationId}/read/${currentUserId}`);
        const ackSeenAt = res?.data?.seenAt || new Date().toISOString();
        if (receiverId && socketRef.current) {
          socketRef.current.emit("markSeen", {
            conversationId,
            receiverId,
            seenAt: ackSeenAt,
          });
        }
      } catch (err) {
        console.error("Mark read error:", err);
      }
    }
    markAsRead();
  }, [conversationId, currentUserId]);

  useEffect(() => {
    const uid = currentUserId;
    if (!uid) return;
    if (!socketRef.current) {
      socketRef.current = io(API_BASE_URL, { transports: ["websocket"] });
    }
    socketRef.current.emit("addUser", uid);

    const handleReceiveMessage = (payload) => {
      if (!payload) return;
      const incomingConversationId = normalizeId(payload.conversationId);
      const myConversationId = normalizeId(conversationId);
      const incomingSenderId = normalizeId(payload.senderId);

      if (incomingConversationId !== myConversationId) return;
      if (incomingSenderId === uid) return; // avoid duplicates for own sent messages

      setMessages((prev) => {
        const syntheticId = `socket-${Date.now()}-${incomingSenderId}`;
        return [
          ...prev,
          {
            _id: payload._id || syntheticId,
            conversationId: payload.conversationId,
            senderId: payload.senderId,
            text: payload.text,
            createdAt: payload.createdAt || new Date().toISOString(),
          },
        ];
      });
    };
    const handleConversationSeen = (payload) => {
      if (!payload) return;
      if (normalizeId(payload.conversationId) !== normalizeId(conversationId)) return;
      setSeenAt(payload.seenAt || new Date().toISOString());
    };

    socketRef.current.on("receiveMessage", handleReceiveMessage);
    socketRef.current.on("conversationSeen", handleConversationSeen);

    return () => {
      socketRef.current?.off("receiveMessage", handleReceiveMessage);
      socketRef.current?.off("conversationSeen", handleConversationSeen);
      socketRef.current?.disconnect();
      socketRef.current = null;
    };
  }, [conversationId, currentUserId]);

  useEffect(() => {
    setHeaderPhoto(resolvePhotoUrl(user.photo));
  }, [user.photo]);

  async function send() {
    const trimmed = text.trim();
    if (!trimmed) return;
    const senderId = currentUserId;
    if (!senderId) {
      setError("Missing logged-in user id. Please login again.");
      return;
    }
    setError("");

    const optimistic = {
      _id: `temp-${Date.now()}`,
      conversationId,
      senderId,
      text: trimmed,
      createdAt: new Date().toISOString(),
      __optimistic: true,
    };

    setMessages((prev) => [...prev, optimistic]);
    setText("");

    try {
      const res = await axios.post(`${API_BASE_URL}/api/messages`, {
        conversationId,
        senderId,
        text: trimmed,
      });
      const saved = res.data?.message || res.data;
      if (!saved) return;

      setMessages((prev) => {
        const withoutTemp = prev.filter((m) => m._id !== optimistic._id);
        if (withoutTemp.some((m) => m._id && saved._id && m._id === saved._id)) return withoutTemp;
        return [...withoutTemp, saved];
      });

      if (receiverId && socketRef.current) {
        socketRef.current.emit("sendMessage", {
          senderId,
          receiverId,
          text: saved.text || trimmed,
          conversationId,
        });
      }
    } catch (err) {
      console.error("Send message error:", err);
      setError("Failed to send message.");
    }
  }

  return (
    <div className="chatPage">
      <div className="chatCard">
        <div className="chatHeader">
          <button
            type="button"
            className="btn-primary"
            style={{ padding: "6px 10px" }}
            onClick={() => navigate("/lawyer/messages")}
            aria-label="Back to messages"
            title="Back to messages"
          >
            ←
          </button>
          <img
            className="chatHeaderAvatar"
            src={headerPhoto}
            alt={user.name}
            onError={() => setHeaderPhoto("/default-avatar.png")}
          />
          <div className="chatHeaderMeta">
            <div className="chatHeaderName">{user.name}</div>
            <div className="chatHeaderSub">Seen recently</div>
          </div>
        </div>

        <div className="chatBody">
          <div className="chatMessages">
            {loading ? (
              <div style={{ color: "#64708a" }}>Loading messages...</div>
            ) : null}
            {error ? <div style={{ color: "#c62828", marginBottom: 8 }}>{error}</div> : null}
            {messages.map((m) => {
              const messageSenderId = normalizeId(m.senderId);
              const isMine = Boolean(currentUserId) && Boolean(messageSenderId) && messageSenderId === currentUserId;
              const isLastMessage = m._id === messages[messages.length - 1]?._id;
              return (
                <div key={m._id} className={`chatRow ${isMine ? "chatRow--right" : "chatRow--left"}`}>
                  <div className="chatRowContent">
                    <div className={`bubble ${isMine ? "bubble--sent" : "bubble--received"}`}>
                      <div>{m.text}</div>
                      <div className="bubbleMeta">{formatTime(m.createdAt || m.at)}</div>
                    </div>
                    {isMine && isLastMessage && seenAt ? (
                      <div className="seenStatus">{formatSeenTime(seenAt)}</div>
                    ) : null}
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </div>
        </div>

        <div className="chatComposer">
          <input
            className="chatInput"
            value={text}
            placeholder="Type a message..."
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
          />
          <button type="button" className="btn-primary chatSendBtn" onClick={send}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

