import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import '../../styles/AdminDashboard.css';

const AdminDashboard = () => {
  const userName = localStorage.getItem('username') || 'Admin';

  return (
    <div className="dashboard-container">
      
      <aside className="sidebar">
        <div className="sidebar-top">
          <div className="sidebar-header">
            <h2 className="brand-title">Admin
              Dashboard</h2>
          </div>
          
          <nav className="nav-menu">
            <Link to="inventory" className="nav-link">Inventory</Link>
            <Link to="post-product" className="nav-link">Post Product</Link>
            <Link to="launch-product" className="nav-link">Launch Product</Link>
            <Link to="lifecycle" className="nav-link">Product Lifecycle</Link>
            <Link to="campaign-action" className="nav-link">Campaign Action</Link>
          </nav>
        </div>

        <div className="user-section">
          <div className="user-details">
            <span className="user-label">Welcome,</span>
            <span className="user-name">{userName}</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>

    </div>
  );
};

export default AdminDashboard;