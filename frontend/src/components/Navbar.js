import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import {
  X,
  Menu,
  BookOpenCheckIcon,
  UserPlus,
  LogIn,
  UserCircle2,
  LogOut,
  CircleQuestionMarkIcon,
} from "lucide-react";
import "../styles/Navbar.css";
import LocalStorageService from "../services/LocalStorageService";

const Navbar = ({ userName, onLogout }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  
  const toggleMenu = () => setMenuOpen(!menuOpen);

  const dashboardPath = LocalStorageService.getDashboardPath();
  const showUserOnThisRoute = LocalStorageService.isLoggedIn();
  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="brand-logo">
          BrandFlow
        </Link>
      </div>
      <div className="menu-icon" onClick={toggleMenu}>
        {menuOpen ? (
          <X size={24} color="#fff" />
        ) : (
          <Menu size={24} color="#fff" />
        )}
      </div>
      <div className={`nav-right ${menuOpen ? "open" : ""}`}>
        <Link
          to="/read"
          className="nav-link"
          onClick={() => setMenuOpen(false)}
        >
          <BookOpenCheckIcon size={18} style={{ marginRight: "6px" }} /> Docs
        </Link>
        <Link
          to="/needhelp"
          className="nav-link"
          onClick={() => setMenuOpen(false)}
        >
          <CircleQuestionMarkIcon size={18} style={{ marginRight: "6px" }} />
          Need Help
        </Link>
        {showUserOnThisRoute ? (
          <>
            <Link to={dashboardPath} className="nav-link">
              <UserCircle2 size={18} style={{ marginRight: "6px" }} />
              {userName}
            </Link>
            <button className="nav-link logout-btn" onClick={onLogout}>
              Logout
              <span>
                <LogOut
                  size={18}
                  style={{ marginLeft: "6px", color: "white" }}
                />
              </span>
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              <LogIn size={18} style={{ marginRight: "6px" }} /> Sign In
            </Link>
            <Link
              to="/register"
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              <UserPlus size={18} style={{ marginRight: "6px" }} /> Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
