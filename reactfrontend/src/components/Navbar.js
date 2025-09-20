import React from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

function Navbar({ isLoggedIn, user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout", {}, { withCredentials: true });
      if (onLogout) onLogout();
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

  return (
  <nav className="navbar navbar-expand-lg" style={{
  background: "#009688",
  boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
  minHeight: 64
}}>
    <div className="container-fluid"> 
      <Link className="navbar-brand nav-link-anim" to="/" style={{ color: "#fff", fontWeight: 700, fontSize: "1.5rem", letterSpacing: "1px", textDecoration: "None" }}>
        DevVault
      </Link>
      <div className="collapse navbar-collapse">
        <ul className="navbar-nav ms-auto">
           {isLoggedIn && user && (
              <li className="nav-item d-flex align-items-center me-3" style={{ color: "#fff", fontWeight: 500 }}>
                Welcome back, {user.name}
              </li>
            )}
          <li className="nav-item">
            <Link className="nav-link nav-link-anim" style={{ textDecoration: "None" }} to="/dashboard">Dashboard</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link nav-link-anim" style={{ textDecoration: "None" }} to="/profile">Profile</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link nav-link-anim" style={{ textDecoration: "None" }} to="/resume">Resume</Link>
          </li>
          {isLoggedIn && (
            <li className="nav-item">
            <button className="btn btn-primary ms-2" onClick={handleLogout}>
                Logout
            </button>
            </li>
        )}
        </ul>
      </div>
    </div>
  </nav>
);
}

export default Navbar;