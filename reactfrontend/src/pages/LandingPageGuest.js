import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function LandingPage() {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    api.get("/auth/verify", { withCredentials: true })
      .then(res => {
        if (res.data && res.data.user) {
          navigate("/dashboard");
        } else {
          setChecking(false);
        }
      })
      .catch(() => setChecking(false));
  }, [navigate]);

  if (checking) return null;

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #e0f7fa 0%, #f8fcfa 100%)",
      display: "flex",
      flexDirection: "column"
    }}>
      {/* Hero Section */}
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
          DevVault
        </h1>
        <p style={{
          fontSize: "1.5rem",
          fontWeight: 400,
          maxWidth: 600,
          margin: "0 auto 32px auto"
        }}>
          Your all-in-one portfolio, resume, and project manager for developers.
        </p>
        <button
          className="btn btn-lg"
          style={{
            background: "#fff",
            color: "#009688",
            border: "2px solid #fff",
            fontWeight: 700,
            fontSize: "1.2rem",
            borderRadius: 32,
            padding: "12px 36px",
            boxShadow: "0 2px 12px rgba(0,150,136,0.10)",
            transition: "background 0.2s, color 0.2s"
          }}
          onClick={() => navigate("/login")}
          onMouseOver={e => {
            e.target.style.background = "#009688";
            e.target.style.color = "#fff";
            e.target.style.border = "2px solid #fff";
          }}
          onMouseOut={e => {
            e.target.style.background = "#fff";
            e.target.style.color = "#009688";
            e.target.style.border = "2px solid #fff";
          }}
        >
          Login / Signup with Google
        </button>
      </header>

      {/* Features Section */}
      <section className="container" style={{ marginTop: 56, marginBottom: 56 }}>
        <div className="row g-4 justify-content-center">
          <div className="col-md-4">
            <div className="card p-4 h-100 text-center" style={{ borderLeft: "6px solid #009688", background: "#fafdff" }}>
              <div style={{
                fontSize: 40,
                color: "#009688",
                marginBottom: 16
              }}>📝</div>
              <h4 className="mb-3" style={{ color: "#009688" }}>Resume Builder</h4>
              <p>
                Instantly create, edit, and download a beautiful, professional resume. Keep your skills, education, and experience up to date.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-4 h-100 text-center" style={{ borderLeft: "6px solid #00796b", background: "#f8fcfa" }}>
              <div style={{
                fontSize: 40,
                color: "#00796b",
                marginBottom: 16
              }}>💼</div>
              <h4 className="mb-3" style={{ color: "#00796b" }}>Project Portfolio</h4>
              <p>
                Showcase your projects with descriptions, tech stacks, and GitHub links. Organize and present your work with ease.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-4 h-100 text-center" style={{ borderLeft: "6px solid #26c6da", background: "#fafdff" }}>
              <div style={{
                fontSize: 40,
                color: "#26c6da",
                marginBottom: 16
              }}>🔒</div>
              <h4 className="mb-3" style={{ color: "#26c6da" }}>Secure & Effortless</h4>
              <p>
                Login securely with Google. Your data is private, safe, and always accessible—no passwords to remember.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section style={{ textAlign: "center", marginBottom: 64 }}>
        <h2 style={{ fontWeight: 700, color: "#009688", marginBottom: 24 }}>
          Ready to build your developer brand?
        </h2>
        <button
          className="btn btn-lg"
          style={{
            background: "#009688",
            color: "#fff",
            border: "2px solid #009688",
            fontWeight: 700,
            fontSize: "1.2rem",
            borderRadius: 32,
            padding: "12px 36px",
            boxShadow: "0 2px 12px rgba(0,150,136,0.10)",
            transition: "background 0.2s, color 0.2s"
          }}
          onClick={() => navigate("/login")}
          onMouseOver={e => {
            e.target.style.background = "#fff";
            e.target.style.color = "#009688";
            e.target.style.border = "2px solid #009688";
          }}
          onMouseOut={e => {
            e.target.style.background = "#009688";
            e.target.style.color = "#fff";
            e.target.style.border = "2px solid #009688";
          }}
        >
          Get Started Now
        </button>
      </section>

      {/* Footer */}
      <footer style={{
        background: "#009688",
        color: "#fff",
        textAlign: "center",
        padding: "18px 0",
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        fontSize: "1rem"
      }}>
        &copy; {new Date().getFullYear()} DevVault &mdash; Built for developers, by a developer.
      </footer>
    </div>
  );
}