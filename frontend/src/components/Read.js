
import React, { useState } from "react";
import "../styles/Read.css";

const Section = ({ title, children, defaultOpen = false }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="section">
      <button
        className={`section__toggle ${open ? "section__toggle--open" : ""}`}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="section__chevron">{open ? "▼" : "►"}</span> {title}
      </button>
      {open && <div className="section__body">{children}</div>}
    </div>
  );
};

const TabButton = ({ label, active, onClick }) => {
  return (
    <button
      className={`tab ${active ? "tab--active" : ""}`}
      onClick={onClick}
      aria-pressed={active}
      type="button"
    >
      {label}
    </button>
  );
};

export default function Read() {
  const [tab, setTab] = useState("overview");

  return (
    <div className="read">
      <header className="read__header">
        <h1 className="read__title">BrandFlow <span className="gradient-span">Documentation</span></h1>
        <p className="read__subtitle">
          Product Lifecycle &amp; Promotion Management System — consolidated reference.
        </p>
      </header>

      {/* Tabs */}
      <div className="tabs" role="tablist" aria-label="Documentation Sections">
        <TabButton label="Overview" active={tab === "overview"} onClick={() => setTab("overview")} />
        <TabButton label="User Story" active={tab === "user"} onClick={() => setTab("user")} />
        <TabButton label="Admin Story" active={tab === "admin"} onClick={() => setTab("admin")} />
        <TabButton label="Low-Level Design (LLD)" active={tab === "lld"} onClick={() => setTab("lld")} />
      </div>

      {/* Panels */}
      {tab === "overview" && (
        <div className="panel" role="tabpanel" aria-label="Overview">
          <Section title="System Summary" defaultOpen>
            <p>
              <strong>BrandFlow</strong> is a Consumer Goods Product Lifecycle & Promotion Management
              System. It provides role-aware access for Marketing Managers and Admins to manage
              products, campaigns, inventory allocation, analytics, and compliance reporting.
            </p>
          </Section>

          <Section title="Primary Capabilities">
            <ul className="list">
              <li>Authentication: user login/register; admin login; role-based navigation</li>
              <li>Product lifecycle management: create/edit products, categories, status, launch dates </li>
              <li>Campaign management: schedule promotions with discount types and dates  </li>
              <li>Inventory allocation: reserve stock per campaign, replenishment alerts  </li>
              <li>Analytics: sales trends, KPIs, campaign overlay  </li>
              <li>Compliance: logs per campaign and exportable audit reports  </li>
            </ul>
          </Section>

          <Section title="Suggested Navigation">
            <ul className="list list--columns">
              <li>Home / Dashboard</li>
              <li>Products</li>
              <li>Campaigns</li>
              <li>Inventory</li>
              <li>Analytics</li>
              <li>Compliance</li>
              <li>About / Contact</li>
              <li>Logout</li>
            </ul>
          </Section>
        </div>
      )}

      {tab === "user" && (
        <div className="panel" role="tabpanel" aria-label="User Story">
          <Section title="Actor & Purpose" defaultOpen>
            <p>
              <strong>Actor:</strong> Marketing Manager (User)
              <br />
              <strong>Purpose:</strong> Log in, manage products/campaigns, allocate inventory, view analytics & compliance.  
            </p>
          </Section>

          <Section title="Pre-conditions">
            <ul className="list">
              <li>Application running</li>
              <li>Internet available</li>
              <li>User has valid credentials</li>
            </ul>
          </Section>

          <Section title="User Flow">
            <h4 className="heading-sm">Login Page</h4>
            <ul className="list">
              <li>Enter <em>Username</em> and <em>Password</em> (mandatory)</li>
              <li>Buttons: <strong>Admin Login</strong>, <strong>Register</strong>, <strong>Forgot Password</strong>  </li>
            </ul>

            <h4 className="heading-sm">Register Page</h4>
            <ul className="list">
              <li>Mandatory: Name, Email, Password, Role, Contact Details</li>
              <li>Optional: Profile Image</li>
              <li>On success: return to Login</li>
            </ul>

            <h4 className="heading-sm">Dashboard & Modules</h4>
            <ul className="list">
              <li><strong>Products:</strong> Add/Edit (Name, Category, Launch Date, Status)  </li>
              <li><strong>Campaigns:</strong> Create (Product, Discount Type, Start/End)  </li>
              <li><strong>Inventory:</strong> Allocate stock to campaigns  </li>
              <li><strong>Analytics:</strong> View sales trends & KPIs  </li>
              <li><strong>Compliance:</strong> View audit logs, export reports  </li>
            </ul>

            <h4 className="heading-sm">Post-conditions</h4>
            <ul className="list">
              <li>User registered/logged in; data stored; safe logout</li>
            </ul>
          </Section>
        </div>
      )}

      {tab === "admin" && (
        <div className="panel" role="tabpanel" aria-label="Admin Story">
          <Section title="Actor & Purpose" defaultOpen>
            <p>
              <strong>Actor:</strong> Admin
              <br />
              <strong>Purpose:</strong> Log in, monitor compliance, export audit reports, manage user roles.  
            </p>
          </Section>

          <Section title="Pre-conditions">
            <ul className="list">
              <li>Application running</li>
              <li>Internet available</li>
              <li>Admin has valid credentials</li>
            </ul>
          </Section>

          <Section title="Admin Flow">
            <h4 className="heading-sm">Login Page</h4>
            <ul className="list">
              <li>Enter <em>Admin ID</em> and <em>Password</em> (mandatory)  </li>
              <li>Buttons: <strong>User Login</strong>, <strong>Forgot Password</strong>  </li>
            </ul>

            <h4 className="heading-sm">Admin Dashboard</h4>
            <ul className="list">
              <li><strong>Compliance:</strong> View logs (Campaign ID, Type, Findings, Date)  </li>
              <li><strong>Reports:</strong> Export audit reports (PDF/Excel), filter by date/campaign  </li>
              <li><strong>Users:</strong> View registered users, update roles, deactivate accounts  </li>
            </ul>

            <h4 className="heading-sm">Post-conditions</h4>
            <ul className="list">
              <li>Admin logged in; compliance & reports accessible; roles managed; safe logout</li>
            </ul>
          </Section>
        </div>
      )}

      {tab === "lld" && (
        <div className="panel" role="tabpanel" aria-label="Low-Level Design (LLD)">
          <Section title="Project Structure" defaultOpen>
            <pre className="code">
{`/src
├── App.js
├── index.js
├── pages
│   ├── LoginPage.js
│   ├── RegisterUserPage.js
│   ├── DashboardPage.js
│   ├── ProductsPage.js
│   ├── ProductCreatePage.js
│   ├── CampaignsPage.js
│   ├── CampaignCreatePage.js
│   ├── InventoryPage.js
│   ├── SalesAnalyticsPage.js
│   ├── CompliancePage.js
│   ├── AboutBrandFlowPage.js
│   └── ContactUsPage.js
├── components
│   ├── layout
│   │   ├── Navbar.js
│   │   └── Footer.js
│   ├── auth
│   │   ├── LoginForm.js
│   │   ├── AdminLoginForm.js
│   │   └── ForgotPasswordForm.js
│   ├── users
│   │   └── UserRegisterForm.js
│   ├── products
│   │   ├── ProductCard.js
│   │   └── ProductForm.js
│   ├── campaigns
│   │   ├── CampaignCard.js
│   │   └── CampaignForm.js
│   ├── inventory
│   │   ├── InventoryTable.js
│   │   └── StockAllocationForm.js
│   ├── analytics
│   │   ├── SalesTrendChart.js
│   │   └── KPIStats.js
│   └── compliance
│       ├── ComplianceLogTable.js
│       └── AuditReportExport.js
├── routes
│   └── AppRoutes.js
├── context
│   ├── AuthContext.js
│   └── BrandFlowContext.js
├── api
│   ├── productApi.js
│   ├── campaignApi.js
│   ├── inventoryApi.js
│   ├── analyticsApi.js
│   └── complianceApi.js
└── styles
    ├── global.css
    └── layout.css`}
            </pre>

            <p className="muted">Responsibilities and modules are derived from the LLD.</p>
          </Section>

          <Section title="Key Pages & Components">
            <ul className="list">
              <li><strong>LoginPage:</strong> user & admin login (AuthContext)   </li>
              <li><strong>DashboardPage:</strong> role-aware tiles (Products, Campaigns, Inventory, Analytics, Compliance)   </li>
              <li><strong>Products/Campaigns:</strong> listing + create/edit flows with forms   </li>
              <li><strong>Inventory:</strong> stock by warehouse & allocation to campaigns   </li>
              <li><strong>Analytics:</strong> KPI cards & trend chart with campaign overlay   </li>
              <li><strong>Compliance:</strong> logs & audit report export (CSV/XLSX/PDF)   </li>
              <li><strong>Navbar:</strong> role-based visibility for protected areas   </li>
            </ul>
          </Section>
        </div>
      )}
    </div>
  );
}
