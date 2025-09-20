import React from "react";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();

  const handleSuccess = async (credentialResponse) => {
    try {
      const res = await api.post(
        "/auth/google",
        { idToken: credentialResponse.credential },
        { withCredentials: true } // VERY IMPORTANT → store cookie
      );

      console.log("Login success:", res.data);
      navigate("/"); // redirect after login
    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  const handleError = () => {
    console.error("Google Login Failed");
  };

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
          fontSize: "2.5rem",
          fontWeight: 800,
          letterSpacing: "2px",
          marginBottom: 16,
          fontFamily: "'Inter', sans-serif"
        }}>
          Login to DevVault
        </h1>
        <p style={{
          fontSize: "1.2rem",
          fontWeight: 400,
          maxWidth: 600,
          margin: "0 auto 32px auto"
        }}>
          Sign in to manage your portfolio, resume, and projects.
        </p>
        <div style={{ display: "flex", justifyContent: "center" }}>
  <div style={{ transform: "scale(0.85)" }}>
    <GoogleOAuthProvider clientId={process.env.REACT_APP_GOOGLE_CLIENT_ID}>
      <GoogleLogin onSuccess={handleSuccess} onError={handleError} />
    </GoogleOAuthProvider>
  </div>
</div>
      </header>
    </div>
  );
}

export default LoginPage;
