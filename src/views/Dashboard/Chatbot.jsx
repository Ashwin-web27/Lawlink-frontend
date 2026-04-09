
import ReactMarkdown from "react-markdown";
import "../../views/Home/LawDashboardExact.css";

import React, { useState, useRef, useEffect } from "react";
import { motion as Motion } from "framer-motion";

import { getAIBackendURL } from "../../config/apiConfig";



export default function Chatbot() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "bot",
      text: `Welcome to the Indian Education Law Assistant!

I specialize in Indian Education Law and can help you with queries related to:
• Right to Education Act (RTE)
• University Grants Commission (UGC) regulations
• Central Board of Secondary Education (CBSE) rules
• State education policies and regulations
• Educational institution compliance
• Student rights and obligations

Please ask your question, and I'll provide information based on official Indian education law sources.

**Important:** This system provides information from Indian education law sources. It is not a substitute for professional legal advice.`
    }
  ]);
  const bottomRef = useRef(null);
  useEffect(() => {
  bottomRef.current?.scrollIntoView({ behavior: "smooth" });
}, [messages]);

  async function send() {
    if (!query.trim() || loading) return;

    const userText = query.trim();

    // Add user message
    const userMessage = {
      id: Date.now(),
      type: "user",
      text: userText
    };

    setMessages(prev => [...prev, userMessage]);
    setQuery("");

    // Temporary typing indicator
    const loadingId = Date.now() + 1;
    setMessages(prev => [...prev, { id: loadingId, type: "bot", text: "Typing..." }]);
    setLoading(true);

    try {
      const res = await fetch(getAIBackendURL("/chat"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: userText })
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();

      // Render only answer text (clean UI, no source labels)
      const botReply = data.answer?.trim() || 
        "I couldn't find a clear answer in the available education law documents. Please try rephrasing your question.";

      setMessages(prev =>
        prev.map(msg =>
          msg.id === loadingId
            ? { ...msg, type: "bot", text: botReply }
            : msg
        )
      );

    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev =>
        prev.map(msg =>
          msg.id === loadingId
            ? {
                ...msg,
                type: "bot",
                text: "Unable to connect to the chat service. Please try again."
              }
            : msg
        )
      );
    }

    setLoading(false);
  }

  return (
    
      <Motion.div
        className="chatbot-page"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <main className="chat-main">

          <section className="chat-content">
            <div className="chat-box">
              {messages.map(msg => {
                const dir = msg.type === "user" ? 30 : -30;
                return (
                  <Motion.div
                    key={msg.id}
                    className={`msg ${msg.type}`}
                    initial={{ opacity: 0, x: dir }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {msg.type === "user" && <span>{msg.text}</span>}
                    {msg.type === "bot" && <ReactMarkdown>{msg.text}</ReactMarkdown>}
                  </Motion.div>
                );
              })}
              <div ref={bottomRef} />
            </div>
          </section>

          <footer className="chat-input-area">
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Ask your education law question..."
              onKeyDown={e => e.key === "Enter" && send()}
            />
            <button onClick={send} disabled={loading}>
              {loading ? "..." : "Send"}
            </button>
          </footer>

        </main>
      </Motion.div>
  
  );
}
