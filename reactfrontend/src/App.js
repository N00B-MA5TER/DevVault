import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import ProfilePage from "./pages/ProfilePage";
import ResumePage from "./pages/ResumePage";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import api from "./api/axios";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
  const checkAuth = async () => {
    try {
      const res = await api.get("/auth/verify", { withCredentials: true });
      setIsLoggedIn(true);
      setUser(res.data.user);
    } catch {
      setIsLoggedIn(false);
      setUser(null);
    }
  };
  checkAuth();
}, []);

  return (
    <>
      <Navbar isLoggedIn={isLoggedIn} user={user} onLogout={() => {
  setIsLoggedIn(false);
  setUser(null);
}} />
      <Routes>
        <Route path="/" element={<LandingPage isLoggedIn={isLoggedIn} user={user}  />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/resume"
          element={
            <ProtectedRoute>
              <ResumePage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;

