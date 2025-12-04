import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/authPages/Login';
import AdminLayout from './layout/AdminLayout';
import Dashboard from './pages/adminPages/Dashboard';
import Doctors from './pages/adminPages/Doctors';
import Medicines from './pages/adminPages/Medicines';
import RegisterPatient from './pages/adminPages/RegisterPatient';


function App() {
  return (
    <Router>
      {/* <ScrollToTop /> */}
      <Routes>
        {/* Routes with layout */}
        <Route element={<AdminLayout />}>
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/doctors" element={<Doctors />} />
          <Route path="/admin/medicines" element={<Medicines />} />
          <Route path="/admin/patients" element={<RegisterPatient />} />
        </Route>
        {/* Route without layout */}
        <Route path="/" element={<Login />} />

      </Routes>
    </Router>
  );
}


export default App;