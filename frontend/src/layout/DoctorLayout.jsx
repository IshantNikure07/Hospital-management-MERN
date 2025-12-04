import { Outlet, useNavigate } from "react-router-dom";
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import PersonIcon from '@mui/icons-material/Person';
import LogoutIcon from '@mui/icons-material/Logout';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import FavoriteIcon from '@mui/icons-material/Favorite';

const DoctorLayout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-blue-50 flex flex-col relative">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-200/20 rounded-full blur-3xl -z-10"></div>

      {/* ===== Modern Navbar ===== */}
      <nav className="w-full bg-white/80 backdrop-blur-md shadow-lg border-b border-blue-100 sticky top-0 z-50">
        <div className="max-w-[1560px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          {/* Left - Logo & Title */}
          <div className="flex items-center gap-4">
            {/* <div className="bg-linear-to-r from-blue-500 to-blue-700 p-3 rounded-xl shadow-lg hover:scale-105 transition-transform duration-200">
              <LocalHospitalIcon sx={{ color: 'white', fontSize: 32 }} />
            </div> */}
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-blue-700 flex items-center gap-2">
                <MedicalServicesIcon sx={{ fontSize: 24, color: '#1d4ed8' }} />
                Doctor Panel
              </h1>
              <p className="text-xs sm:text-sm text-blue-500 font-medium">
                Hospital Management System
              </p>
            </div>
          </div>

          {/* Right - User Info & Logout */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* User Badge */}
            <div className="hidden sm:flex items-center gap-2 bg-linear-to-br from-blue-50 to-blue-100 px-4 py-2 rounded-xl border border-blue-200 shadow-sm">
              <div className="bg-blue-500 px-2 py-1.5 rounded-full">
                <PersonIcon sx={{ color: 'white', fontSize: 18 }} />
              </div>
              <div>
                <p className="text-xs text-blue-600 font-medium">Welcome</p>
                <p className="text-sm text-blue-900 font-bold">Dr. Smith</p>
              </div>
            </div>

            {/* Mobile User Icon */}
            <div className="sm:hidden bg-linear-to-br from-blue-50 to-blue-100 p-2 rounded-xl border border-blue-200">
              <PersonIcon sx={{ color: '#1d4ed8', fontSize: 24 }} />
            </div>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-linear-to-r from-red-500 to-red-600 text-white font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
            >
              <LogoutIcon sx={{ fontSize: 18 }} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </nav>

      {/* ===== Main Content Area ===== */}
      <main className="flex-1 w-full">
        <div className="max-w-[1560px] mx-auto px-4 sm:px-6 py-6">
          <Outlet />
        </div>
      </main>

      {/* ===== Beautiful Footer ===== */}
      <footer className="w-full bg-white/80 backdrop-blur-md border-t border-blue-100 shadow-lg mt-auto">
        <div className="max-w-[1560px] mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Left - Branding */}
            <div className="flex items-center gap-3">
              <div className="bg-linear-to-r from-blue-500 to-blue-700 p-2 rounded-lg shadow">
                <FavoriteIcon sx={{ color: 'white', fontSize: 20 }} />
              </div>
              <div className="text-center sm:text-left">
                <p className="text-sm font-bold text-blue-700">Hospital Management System</p>
                <p className="text-xs text-blue-500">Caring for your health, always</p>
              </div>
            </div>

            {/* Right - Copyright */}
            <div className="text-center sm:text-right">
              <p className="text-sm text-blue-600 font-medium">
                © {new Date().getFullYear()} All Rights Reserved
              </p>
              <p className="text-xs text-blue-400">
                Powered by Healthcare Technology
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DoctorLayout;
