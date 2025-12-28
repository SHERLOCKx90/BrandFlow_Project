import React from "react";
import { NavLink } from "react-router-dom";
import "../../styles/Market.css";
import {
  ChartNoAxesCombined,
  CircleQuestionMark,
  FileDown,
  LayoutPanelLeft,
  MegaphoneIcon,
  PackageSearch,
  Plus,
  PlusCircle,
  Settings2,
} from "lucide-react";

export default function MarketSidebar({ open, onClose }) {
  return (
    <aside
      className={`sidebar ${open ? "open" : ""}`}
      aria-label="Market navigation"
    >
      {/* <div className="brand">Marketing</div> */}
      <nav className="nav" onClick={onClose}>
        <NavLink
          to="/marketdashboard"
          end
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          <LayoutPanelLeft size={18} /> Home
        </NavLink>

        <NavLink
          to="/marketdashboard/campaigns"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          <MegaphoneIcon size={18} /> View Campaigns
        </NavLink>

        <NavLink
          to="/marketdashboard/add-campaign"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          <Plus size={18} /> Add Campaign
        </NavLink>

        <NavLink
          to="/marketdashboard/management"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          <Settings2 size={18} /> Campaign Management
        </NavLink>

        <NavLink
          to="/marketdashboard/analysis"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          <ChartNoAxesCombined size={18} /> Market Analysis
        </NavLink>

        <NavLink
          to="/marketdashboard/products"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          <PackageSearch size={18} /> Products
        </NavLink>

        <NavLink
          to="/marketdashboard/reports"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          <FileDown size={18} /> Reports
        </NavLink>
      </nav>
    </aside>
  );
}
