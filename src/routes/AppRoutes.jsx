import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";


import Home from "../views/Home/Home.jsx";
import SelectRole from "../views/SelectRole/SelectRole.jsx";
import ChatPage from "../views/Chat/ChatPage.jsx";
import LawyerLogin from "../views/LawyerLogin/LawyerLogin.jsx";
import UserLogin from "../views/UserLogin/UserLogin.jsx";
import UserDashboard from "../views/UserDashboard/UserDashboard.jsx";
import Profile from "../views/Profile/Profile.jsx";
import FindLawyer from "../views/FindLawyer/FindLawyer.jsx";
import Appointments from "../views/Appointments/Appointments.jsx";
import LegalInfo from "../views/LegalInfo/LegalInfo.jsx";
 

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/select-role" element={<SelectRole />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/lawyer-login" element={<LawyerLogin />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/find-lawyer" element={<FindLawyer />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/legalinfo" element={<LegalInfo/>} />

      </Routes>
    </BrowserRouter>
  );
}
