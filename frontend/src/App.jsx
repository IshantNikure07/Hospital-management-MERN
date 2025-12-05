import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/authPages/Login';
import AdminLayout from './layout/AdminLayout';
import Dashboard from './pages/adminPages/Dashboard';
import Doctors from './pages/adminPages/Doctors';
import Medicines from './pages/adminPages/Medicines';
import RegisterPatient from './pages/adminPages/RegisterPatient';
import Patients from './pages/doctorPages/Patients';
import DoctorLayout from './layout/DoctorLayout';
import ProtectedRoute from './routes/ProtectedRoutes';
import Hospitals from './pages/adminPages/Hospitals';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import DoctorProtectedRoutes from './routes/DoctorProtectedRoutes';


function App() {
  return (
    <Router>
      {/* <ScrollToTop /> */}
      <ToastContainer />
      <Routes>
        {/* Routes with layout */}
        <Route element={<ProtectedRoute  />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin/Hospitals" element={<Hospitals />} />
            <Route path="/admin/doctors" element={<Doctors />} />
            <Route path="/admin/medicines" element={<Medicines />} />
            <Route path="/admin/patients" element={<RegisterPatient />} />
          </Route>
         </Route>
        {/* Route without layout */}
        <Route element={<DoctorProtectedRoutes/>}>
        <Route element={<DoctorLayout />}>
          <Route path="/doctor/patients" element={<Patients />} />
        </Route>
        </Route>
        
        <Route path="/" element={<Login />} />

      </Routes>
    </Router>
  );
}


export default App;