import React, { useEffect, useMemo, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import LawyerSidebar from "./LawyerSidebar";
import "./LawyerLayout.css";

const MOBILE_BREAKPOINT_PX = 768;

function getIsMobile() {
  if (typeof window === "undefined") return false;
  return window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT_PX - 1}px)`).matches;
}

export default function LawyerLayout() {
  const location = useLocation();

  const [isMobile, setIsMobile] = useState(getIsMobile);
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => !getIsMobile());
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT_PX - 1}px)`);
    const onChange = (e) => {
      const nextIsMobile = e.matches;
      setIsMobile(nextIsMobile);
      setIsSidebarOpen(!nextIsMobile);
      if (nextIsMobile) setIsSidebarCollapsed(false);
    };

    // set initial in case SSR/hydration or early render mismatch
    onChange(mql);

    if (typeof mql.addEventListener === "function") {
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    }
    // Safari fallback
    // eslint-disable-next-line deprecation/deprecation
    mql.addListener(onChange);
    // eslint-disable-next-line deprecation/deprecation
    return () => mql.removeListener(onChange);
  }, []);

  // Close sidebar after navigation on mobile
  useEffect(() => {
    if (isMobile) setIsSidebarOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const showOverlay = isMobile && isSidebarOpen;
  const sidebarMode = useMemo(() => (isMobile ? "offcanvas" : "docked"), [isMobile]);

  return (
    <div className="lawyerLayoutRoot">
      <header className="lawyerTopbar">
        <button
          type="button"
          className="lawyerHamburger"
          aria-label={isSidebarOpen ? "Close menu" : "Open menu"}
          aria-expanded={isSidebarOpen}
          onClick={() => setIsSidebarOpen((v) => !v)}
        >
          ☰
        </button>

        <div className="lawyerTopbarTitle">Law Link</div>

        <div className="lawyerTopbarRight">
          {!isMobile && (
            <button
              type="button"
              className="lawyerCollapseBtn"
              aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              onClick={() => setIsSidebarCollapsed((v) => !v)}
            >
              {isSidebarCollapsed ? "»" : "«"}
            </button>
          )}
        </div>
      </header>

      <div className="lawyerLayoutShell">
        <LawyerSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          mode={sidebarMode}
          isCollapsed={isSidebarCollapsed}
          onNavigate={() => {
            if (isMobile) setIsSidebarOpen(false);
          }}
        />

        <main
          className="lawyerMain"
          aria-hidden={showOverlay ? true : undefined}
        >
          <div className="lawyerMainInner">
            <Outlet />
          </div>
        </main>
      </div>

      {showOverlay && (
        <button
          type="button"
          className="lawyerOverlay"
          aria-label="Close sidebar overlay"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}
