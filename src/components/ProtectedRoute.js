import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  // Only allow access if user exists in localStorage
  const user = localStorage.getItem("opalUser");

  // Check if the user is logged in
  if (!user) {
    alert("You must be logged in to access this page!");
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
