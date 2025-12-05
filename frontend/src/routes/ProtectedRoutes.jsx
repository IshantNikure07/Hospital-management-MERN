// src/routes/ProtectedRoutes.jsx
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoutes = () => {
  const token = sessionStorage.getItem("token");
  const role = sessionStorage.getItem("role");

  // ❌ Not logged in
  if (!token || role !== "admin") {
    return <Navigate to="/" replace />;
  }


  // ✅ Authorized
  return <Outlet />;
};

export default ProtectedRoutes;
