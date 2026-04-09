// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Home + Auth pages
import Home from "./views/Home/Home";
import Login from "./views/Auth/Login";
import Register from "./views/Auth/Register";   // ⭐ IMPORTANT — added Register
import ForgotPassword from "./views/Auth/ForgotPassword";

// Dashboard pages
import UserDashboard from "./views/Dashboard/UserDashboard";
import Chatbot from "./views/Dashboard/Chatbot";
import LegalInformation from "./views/Dashboard/LegalInformation";
import ContactLawyer from "./views/Dashboard/ContactLawyer";
import LawyerDetails from "./views/Dashboard/LawyerDetails";
import UserProfile from "./views/Dashboard/UserProfile";
import Logout from "./views/Dashboard/Logout";
import BookAppointment from "./views/Dashboard/BookAppointment";
import UserLayout from "./views/Dashboard/UserLayout";
import LawyerHome from "./views/LawyerDashboard/LawyerHome";
import LawyerAppointments from "./views/LawyerDashboard/LawyerAppointments";
import LawyerChatbot from "./views/LawyerDashboard/LawyerChatbot";
import LawyerProfile from "./views/LawyerDashboard/LawyerProfile";
import LawyerLayout from "./views/LawyerDashboard/LawyerLayout";
import UserChat from "./views/Chat/UserChat";
import UserMessages from "./views/Chat/UserMessages";
import LawyerMessages from "./views/Chat/LawyerMessages";
import LawyerChat from "./views/Chat/LawyerChat";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Homepage (no header) */}
        <Route path="/" element={<Home />} />

        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* ⭐ Register */}
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Dashboard main — redirect to chatbot */}
        <Route
          path="/user-dashboard"
          element={<Navigate to="/user/dashboard" replace />}
        />

        {/* Dashboard pages */}
        <Route path="/user" element={<UserLayout />}>
          <Route path="dashboard" element={<UserDashboard />} />
          <Route path="chatbot" element={<Chatbot />} />
          <Route path="legal-info" element={<LegalInformation />} />
          <Route path="contact-lawyer" element={<ContactLawyer />} />
          <Route path="messages" element={<UserMessages />} />
          <Route path="chat/:conversationId" element={<UserChat />} />
          <Route path="profile" element={<UserProfile />} />
          <Route path="book-appointment/:lawyerId" element={<BookAppointment />} />
          <Route path="lawyer/:id" element={<LawyerDetails />} />
        </Route>
        <Route path="/book-appointment/:lawyerId" element={<BookAppointment />} />
        
        <Route path="/lawyer" element={<LawyerLayout />}>
          <Route index element={<LawyerHome />} />
          <Route path="appointments" element={<LawyerAppointments />} />
          <Route path="messages" element={<LawyerMessages />} />
          <Route path="chat/:conversationId" element={<LawyerChat />} />
          <Route path="chatbot" element={<LawyerChatbot />} />
          <Route path="profile" element={<LawyerProfile />} />
        </Route>


        {/* Logout */}
        <Route path="/logout" element={<Logout />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}
