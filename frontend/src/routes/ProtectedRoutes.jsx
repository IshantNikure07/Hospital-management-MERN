// src/routes/ProtectedRoute.jsx
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const token = sessionStorage.getItem("token");

  if (!token) {
    return <Navigate to="/" replace />; // Redirect to login if not authenticated
  }

  return <Outlet />;
};

export default ProtectedRoute;
