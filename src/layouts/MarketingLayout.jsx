import React from "react";
import { Outlet } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

import "../views/Home/LawDashboardExact.css";

export default function MarketingLayout() {
  return (
    <div className="law-page">
      <SiteHeader />
      <main>
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <Outlet />
        </Motion.div>
      </main>
      <SiteFooter />
    </div>
  );
}

