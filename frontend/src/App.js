import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import LocalStorageService from "./services/LocalStorageService";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Login from "./components/Login";
import Register from "./components/Register";
import Read from "./components/Read";
import MarketDashboard from "./components/marketing/MarketDashboard";
import AdminDashboard from "./components/admin/AdminDashboard";
import Inventory from "./components/admin/Inventory";
import PostProduct from "./components/admin/PostProduct";
import LaunchProduct from "./components/admin/LaunchProduct";
import ProductLifecycle from "./components/admin/ProductLifecycle";
import "./App.css";
import MarketingHome from "./components/marketing/MarketingHome";
import ViewCampaigns from "./components/marketing/ViewCampaigns";
import AddCampaign from "./components/marketing/AddCampaign";
import CampaignManagement from "./components/marketing/CampaignManagement";
import Reports from "./components/marketing/Reports";
import Products from "./components/Products";
import NeedHelp from "./components/NeedHelp";
import MarketAnalytics from "./components/marketing/MarketAnalytics";
import CampaignAction from "./components/admin/CampaignAction";

const App = () => {
  const [userName, setUserName] = useState(LocalStorageService.getUsername());
  const navigate = useNavigate();

  const handleLogin = (user) => {
    LocalStorageService.handleLogin(user);
    setUserName(user.username);

    const targetPath =
      LocalStorageService.getDashboardPath() || "/admindashboard";
    navigate(targetPath);
  };

  const handleLogout = () => {
    LocalStorageService.logout();
    setUserName(null);
    navigate("/login");
  };

  return (
    <>
      <Navbar userName={userName} onLogout={handleLogout} />
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/register" element={<Register />} />
          {/* <Route path="/admindashboard" element={<AdminDashboard />} /> */}
          <Route path="/marketdashboard/*" element={<MarketDashboard />}>
            <Route path="markethome" element={<MarketingHome />} />
            <Route path="campaigns" element={<ViewCampaigns />} />
            <Route path="add-campaign" element={<AddCampaign />} />
            <Route path="management" element={<CampaignManagement />} />
            <Route path="analysis" element={<MarketAnalytics />} />
            <Route path="reports" element={<Reports />} />
            <Route path="products" element={<Products />} />
          </Route>
          <Route path="/read" element={<Read />} />
          <Route path="/needhelp" element={<NeedHelp />} />
          {/* <Route path="/read" element={<Read />} /> */}
          {/* <Route path="/marketdashboard" element={<MarketDashboard />} /> */}

          <Route path="/admindashboard" element={<AdminDashboard />}>
            <Route index element={<Navigate to="inventory" replace />} />
            <Route path="inventory" element={<Inventory />} />
            <Route path="post-product" element={<PostProduct />} />
            <Route path="edit-product/:id" element={<PostProduct />} />
            <Route path="launch-product" element={<LaunchProduct />} />
            <Route path="lifecycle" element={<ProductLifecycle />} />
            <Route path="campaign-action" element={<CampaignAction />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  );
};

export default function RootApp() {
  return (
    <Router>
      <App />
    </Router>
  );
}
