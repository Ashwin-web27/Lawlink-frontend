// src/views/Dashboard/Logout.jsx
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear auth tokens (adjust to your auth storage)
    localStorage.removeItem("userToken");
    localStorage.removeItem("user");
    // redirect to login
    navigate("/login", { replace: true });
  }, [navigate]);

  return null; // or a small message/spinner while redirecting
}
