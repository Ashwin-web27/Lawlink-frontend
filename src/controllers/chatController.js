import axios from "axios";
import { getAIBackendURL } from "../config/apiConfig";

export const sendMessage = async (message) => {
  try {
    const res = await axios.post(getAIBackendURL("/chat"), {
      question: message,
    });

    return res.data.answer || "No answer found.";
  } catch (err) {
    console.error("Chat error:", err);
    return "Error: Unable to reach the legal chat service. Ensure the Node.js backend is running on port 8000.";
  }
};

// Get full chat response with sources and confidence
export const sendMessageWithDetails = async (message) => {
  try {
    const res = await axios.post(getAIBackendURL("/chat"), {
      question: message,
    });

    return res.data; // { answer, answer_source?, sources? }
  } catch (err) {
    console.error("Chat error:", err);
    throw err;
  }
};
