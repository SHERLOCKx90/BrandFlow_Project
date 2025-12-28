import React, { useState } from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import MarketSidebar from "./MarketSidebar";
import MarketingHome from "./MarketingHome";
import ViewCampaigns from "./ViewCampaigns";
import AddCampaign from "./AddCampaign";
import CampaignManagement from "./CampaignManagement";
import MarketAnalysis from "./MarketAnalytics";
import Reports from "./Reports";
import Products from "../Products";
import "../../styles/Market.css";

export default function MarketDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="market-shell">
      {/* Top bar */}
      <div className="topbar">
        <button
          className="hamburger"
          onClick={() => setSidebarOpen((p) => !p)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>
        <div className="topbar-title">Marketing Dashboard</div>
      </div>

      {/* Layout */}
      <div className="content-shell">
        <MarketSidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          className="content-shell-side"
        />

        {/* Backdrop */}
        <div
          className={`backdrop ${sidebarOpen ? "show" : ""}`}
          onClick={() => setSidebarOpen(false)}
          aria-hidden={!sidebarOpen}
        />

        {/* Main content */}
        <main className="main" role="main">
          <Routes>
            <Route index element={<MarketingHome />} />
            <Route path="campaigns" element={<ViewCampaigns />} />
            <Route path="add-campaign" element={<AddCampaign />} />
            <Route path="management" element={<CampaignManagement />} />
            <Route path="analysis" element={<MarketAnalysis />} />
            <Route path="reports" element={<Reports />} />
            <Route path="products" element={<Products />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
