import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { logout, trustScore } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (location.pathname === "/" || location.pathname === "/login") {
    return null;
  }

  const trustLabel = trustScore > 80 ? "High" : trustScore > 50 ? "Medium" : "Low";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="app-navbar-wrap">
      <div className="app-navbar">
        <div className="app-brand">FinBank</div>

        <nav className="app-nav-links">
          <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "active" : "")}>Dashboard</NavLink>
          <NavLink to="/accounts" className={({ isActive }) => (isActive ? "active" : "")}>Accounts</NavLink>
          <NavLink to="/cards" className={({ isActive }) => (isActive ? "active" : "")}>Cards</NavLink>
          <NavLink to="/transfer" className={({ isActive }) => (isActive ? "active" : "")}>Transfer</NavLink>
          <NavLink to="/security-center" className={({ isActive }) => (isActive ? "active" : "")}>Security</NavLink>
        </nav>

        <div className="app-nav-actions">
          <span className="trust-pill">{trustLabel} Trust: {trustScore}</span>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>
    </header>
  );
}
