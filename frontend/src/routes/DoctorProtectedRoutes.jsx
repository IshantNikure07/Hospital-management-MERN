// src/routes/DoctorProtectedRoutes.jsx
import { Navigate, Outlet } from "react-router-dom";

const DoctorProtectedRoutes = () => {
  const token = sessionStorage.getItem("token");
  const role = sessionStorage.getItem("role");

  // ❌ Not logged in OR not a doctor
  if (role !== "doctor" || !token ) {
    return <Navigate to="/" replace />;
  }

  // ✅ Logged in as Doctor
  return <Outlet />;
};

export default DoctorProtectedRoutes;
