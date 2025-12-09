

import React, { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DeleteIcon from '@mui/icons-material/Delete';
import useDoctor from "../../hooks/doctors/useDoctor";
import useHospital from "../../hooks/hospital/useHospital";

// const initialDoctors = [
//   {
//     name: "Dr. John Doe",
//     email: "john@example.com",
//     password: "********",
//     specialization: "Cardiology",
//     phone: "123-456-7890",
//     hospital: "City Hospital",
//   },
//   {
//     name: "Dr. Jane Smith",
//     email: "jane@example.com",
//     password: "********",
//     specialization: "Neurology",
//     phone: "987-654-3210",
//     hospital: "Metro Hospital",
//   },
// ];

const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().min(6, "Min 6 characters").required("Password is required"),
  specialization: Yup.string().required("Specialization is required"),
  phone: Yup.string().required("Phone is required"),
  hospital: Yup.string().required("Hospital Name is required"),
});

const Doctors = () => {
  // const [doctors, setDoctors] = useState(initialDoctors);
  const { doctors, loading, fetchAllDoctors, addDoctor } = useDoctor();
  const { hospitals, fetchAllHospital } = useHospital();
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    fetchAllDoctors();
    fetchAllHospital();
  }, [])

  const handleSubmit = async (values, { resetForm }) => {
    // 1️⃣ Find selected hospital object by name
    const selectedHospital = hospitals.find(
      (hosp) => hosp.name === values.hospital
    );

    if (!selectedHospital) {
      alert("Hospital not found");
      return;
    }

    // 2️⃣ Build payload with BOTH name + id
    const payload = {
      ...values,               // name, email, password, specialization, phone
      hospital: selectedHospital.name, // ✅ Hospital Name
      hospitalId: selectedHospital._id // ✅ Hospital ObjectId
    };

    // 3️⃣ Call API
    await addDoctor(payload);

    setModalOpen(false);
    resetForm();
  };
  ;

  return (
    <div className="p-2 sm:p-6 ">
      <div className="flex flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-blue-700">Doctors</h1>
        <button
          className="bg-linear-to-r from-blue-500 to-blue-700 text-white px-4 sm:px-6 py-2 rounded-xl font-semibold shadow hover:scale-105 transition-transform text-sm sm:text-base"
          onClick={() => setModalOpen(true)}
        >
          + Add Doctor
        </button>
      </div>

      {/* Desktop Table View - Hidden on mobile */}
      <div className="hidden md:block w-full overflow-x-auto rounded-2xl shadow bg-white/80 border border-blue-100 mt-2">
        <Table size="small" aria-label="doctors table">
          <TableHead>
            <TableRow sx={{ background: '#eff6ff' }}>
              <TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }}>Name</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }}>Email</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }}>Password</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }}>Specialization</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }}>Phone</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }}>Hospital Name</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }} align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {doctors?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ color: '#60a5fa', py: 4 }}>
                  No doctors found.
                </TableCell>
              </TableRow>
            ) : (
              doctors?.map((doc, idx) => (
                <TableRow key={idx} hover sx={{ borderColor: '#dbeafe' }}>
                  <TableCell>{doc.name}</TableCell>
                  <TableCell>{doc.email}</TableCell>
                  <TableCell>*******</TableCell>
                  <TableCell>{doc.specialization}</TableCell>
                  <TableCell>{doc.phone}</TableCell>
                  <TableCell>{doc.hospital}</TableCell>
                  <TableCell>
                    <Button size="small" onClick={() => handleView(hosp)} sx={{ minWidth: 0, color: '#2563eb', mr: 1 }} title="View">
                      <VisibilityIcon />
                    </Button>
                    <Button size="small" onClick={() => handleDelete(hosp)} sx={{ minWidth: 0, color: '#ef4444' }} title="Delete">
                      <DeleteIcon />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Card View - Hidden on desktop */}
      <div className="md:hidden space-y-4">
        {doctors.length === 0 ? (
          <div className="bg-white/80 rounded-2xl shadow border border-blue-100 p-6 text-center text-blue-400">
            No doctors found.
          </div>
        ) : (
          doctors.map((doc, idx) => (
            <div key={idx} className="bg-white/80 rounded-2xl shadow border border-blue-100 p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-blue-100 pb-2">
                <h3 className="font-bold text-blue-700 text-lg">{doc.name}</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex">
                  <span className="font-semibold text-blue-600 w-32">Email:</span>
                  <span className="text-gray-700 break-all">{doc.email}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold text-blue-600 w-32">Password:</span>
                  <span className="text-gray-700">{doc.password}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold text-blue-600 w-32">Specialization:</span>
                  <span className="text-gray-700">{doc.specialization}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold text-blue-600 w-32">Phone:</span>
                  <span className="text-gray-700">{doc.phone}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold text-blue-600 w-32">Hospital:</span>
                  <span className="text-gray-700">{doc.hospital}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>


      {/* Modal for Add Doctor */}
      {modalOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30 px-2">
          <div className="bg-white/90 rounded-2xl shadow-2xl p-4 sm:p-6 w-full max-w-md border border-blue-100 relative max-h-[95vh] overflow-y-auto">
            <button
              className="absolute top-2 right-2 sm:top-3 sm:right-3 text-blue-400 hover:text-blue-700 text-xl font-bold"
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
            >
              ×
            </button>
            <h2 className="text-lg sm:text-xl font-bold text-blue-700 mb-4">Add Doctor</h2>
            <Formik
              initialValues={{
                name: "",
                email: "",
                password: "",
                specialization: "",
                phone: "",
                hospital: "",
              }}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ errors, touched }) => (
                <Form className="flex flex-col gap-3 sm:gap-4">
                  <div>
                    <label className="block text-blue-500 mb-1">Name</label>
                    <Field name="name" className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm" />
                    <ErrorMessage name="name" component="div" className="text-xs text-red-500 mt-1" />
                  </div>
                  <div>
                    <label className="block text-blue-500 mb-1">Email</label>
                    <Field name="email" type="email" className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm" />
                    <ErrorMessage name="email" component="div" className="text-xs text-red-500 mt-1" />
                  </div>
                  <div>
                    <label className="block text-blue-500 mb-1">Password</label>
                    <Field name="password" type="password" className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm" />
                    <ErrorMessage name="password" component="div" className="text-xs text-red-500 mt-1" />
                  </div>
                  <div>
                    <label className="block text-blue-500 mb-1">Specialization</label>
                    <Field name="specialization" className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm" />
                    <ErrorMessage name="specialization" component="div" className="text-xs text-red-500 mt-1" />
                  </div>
                  <div>
                    <label className="block text-blue-500 mb-1">Phone</label>
                    <Field name="phone" className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm" />
                    <ErrorMessage name="phone" component="div" className="text-xs text-red-500 mt-1" />
                  </div>
                  <div>
                    <label className="block text-blue-500 mb-1">Hospital Name</label>
                    <Field as="select" name="hospital" className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm">
                      <option value="">Select Hospital</option>
                      {Array.isArray(hospitals) && hospitals.map((hosp, idx) => (
                        <option key={idx} value={hosp.name}>{hosp.name}</option>
                      ))}
                    </Field>
                    <ErrorMessage name="hospital" component="div" className="text-xs text-red-500 mt-1" />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2 rounded-xl bg-linear-to-r from-blue-500 to-blue-700 text-white font-bold shadow hover:scale-105 transition-transform text-sm"
                  >
                    Add Doctor
                  </button>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      )}
    </div>
  );
}

export default Doctors