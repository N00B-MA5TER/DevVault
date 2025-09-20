import React from "react";
import { Link } from "react-router-dom";

export default function LandingPageWelcome({ user }) {
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #e0f7fa 0%, #f8fcfa 100%)",
      display: "flex",
      flexDirection: "column"
    }}>
      <header style={{
        padding: "64px 0 32px 0",
        textAlign: "center",
        background: "linear-gradient(90deg, #009688 0%, #26c6da 100%)",
        color: "#fff",
        borderBottomLeftRadius: 48,
        borderBottomRightRadius: 48,
        boxShadow: "0 4px 32px rgba(0,150,136,0.08)"
      }}>
        <h1 style={{
          fontSize: "3rem",
          fontWeight: 800,
          letterSpacing: "2px",
          marginBottom: 16,
          fontFamily: "'Inter', sans-serif"
        }}>
          Welcome back, {user.name}!
        </h1>
        <p style={{
          fontSize: "1.5rem",
          fontWeight: 400,
          maxWidth: 600,
          margin: "0 auto 32px auto"
        }}>
          Glad to see you again. Jump right into your dashboard, update your profile, or download your latest resume!
        </p>
        <div>
          <Link to="/dashboard" className="btn btn-lg btn-primary mx-2">Go to Dashboard</Link>
          <Link to="/profile" className="btn btn-lg btn-secondary mx-2">Edit Profile</Link>
          <Link to="/resume" className="btn btn-lg btn-success mx-2">Resume</Link>
        </div>
      </header>
      {/* ...reuse features and footer from guest landing page if you want... */}

      
    </div>
  );
}