import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PublicNavbar() {
  const { token } = useAuth();
  const navigate = useNavigate();

  const handlePrimaryAction = () => {
    if (token) {
      navigate("/dashboard");
      return;
    }

    navigate("/login");
  };

  return (
    <header className="home-navbar">
      <div className="home-brand">FinBank</div>

      <nav className="home-nav-links">
        <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>Home</NavLink>
        <NavLink to="/services" className={({ isActive }) => (isActive ? "active" : "")}>Services</NavLink>
        <NavLink to="/why-us" className={({ isActive }) => (isActive ? "active" : "")}>Why Us</NavLink>
        <NavLink to="/security" className={({ isActive }) => (isActive ? "active" : "")}>Security</NavLink>
      </nav>

      <div className="home-nav-actions">
        <Link to="/login" className="home-link-btn">Sign In</Link>
        <button type="button" className="home-primary-btn" onClick={handlePrimaryAction}>
          {token ? "Go to Dashboard" : "Open Account"}
        </button>
      </div>
    </header>
  );
}
