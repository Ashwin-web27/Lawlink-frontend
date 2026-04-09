/**
 * API Configuration
 *
 * - USER_BACKEND (Node, port 8000): Auth, lawyers, appointments, **legal chat orchestrator** (RAG → Gemini).
 * - AI_BACKEND (FastAPI, port 5000): Dataset / search only — **do not call /chat from the frontend**;
 *   the browser talks to Node; Node calls FastAPI for RAG.
 */

export const API_CONFIG = {
  AI_BACKEND: {
    baseURL: "https://llm.skyzin.com/api",
    endpoints: {
      search: "/search",
      health: "/health",
      stats: "/stats",
      analytics: "/analytics",
    },
  },

  USER_BACKEND: {
    baseURL: "https://law-api.skyzin.com/api",
    endpoints: {
      auth: {
        login: "/auth/login",
        register: "/auth/register",
        logout: "/auth/logout",
      },
      lawyer: {
        list: "/lawyer/list",
        profile: "/lawyer/profile",
        update: "/lawyer/update",
      },
      appointments: {
        book: "/appointments/book",
        user: "/appointments/user",
        lawyer: "/appointments/lawyer",
        update: "/appointments/update",
      },
      chat: "/chat",
    },
  },
};

/** Legal chat (RAG + Gemini fallback) — always Node port 8000. */
export const getAIBackendURL = (endpoint) => {
  const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  if (path === "/chat" || path.startsWith("/chat/")) {
    return `${API_CONFIG.USER_BACKEND.baseURL}/chat`;
  }
  return `${API_CONFIG.AI_BACKEND.baseURL}${path}`;
};

export const getUserBackendURL = (endpoint) => {
  return `${API_CONFIG.USER_BACKEND.baseURL}${endpoint}`;
};

export default API_CONFIG;
