import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import LandingPage from "../pages/LandingPage";
import UserLoginPage from "../pages/UserLoginPage";
import StaffLoginPage from "../pages/StaffLoginPage";
import UserDashboard from "../pages/UserDashboard";
import StaffDashboard from "../pages/StaffDashboard";

const Router = () => {
  const [currentPage, setCurrentPage] = useState("landing");
  const { user, profile, loading } = useAuth();

  useEffect(() => {
    if (!loading && user && profile) {
      if (profile.role === "staff") {
        setCurrentPage("staff-dashboard");
      } else {
        setCurrentPage("user-dashboard");
      }
    } else if (!loading && !user) {
      if (
        currentPage !== "landing" &&
        currentPage !== "user-login" &&
        currentPage !== "staff-login"
      ) {
        setCurrentPage("landing");
      }
    }
  }, [user, profile, loading]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  const pages = {
    landing: <LandingPage onNavigate={setCurrentPage} />,
    "user-login": <UserLoginPage onNavigate={setCurrentPage} />,
    "staff-login": <StaffLoginPage onNavigate={setCurrentPage} />,
    "user-dashboard": <UserDashboard />,
    "staff-dashboard": <StaffDashboard />,
  };

  return pages[currentPage] || pages["landing"];
};

export default Router;
