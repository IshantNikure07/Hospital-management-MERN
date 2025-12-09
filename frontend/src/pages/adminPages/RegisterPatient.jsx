

import React, { useState, useEffect } from "react";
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
import usePatient from "../../hooks/patient/usePatient";
import useHospital from "../../hooks/hospital/useHospital";
import useDoctor from "../../hooks/doctors/useDoctor";

// ...existing code...

const validationSchema = Yup.object({
  patientName: Yup.string().required("Patient Name is required"),
  age: Yup.number().min(1, "Age must be at least 1").required("Age is required"),
  gender: Yup.string().oneOf(["Male", "Female", "Other"], "Select a valid gender").required("Gender is required"),
  phone: Yup.string().required("Phone is required"),
  address: Yup.string().required("Address is required"),
  hospital: Yup.string().required("Hospital is required"),
  doctorId: Yup.string().required("Doctor is required"),
  complaint: Yup.string().required("Complaint/Symptoms is required"),
});




const RegisterPatient = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const { patients, addPatient, fetchAllPatients, loading } = usePatient();
  const { hospitals, fetchAllHospital } = useHospital();
  const { doctors, fetchAllDoctors } = useDoctor();
  const [selectedHospital, setSelectedHospital] = useState("");
  const today = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    fetchAllPatients();
    fetchAllHospital();
    fetchAllDoctors();
  }, []);

  return (
    <div className="p-2 sm:p-6 ">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-blue-700">Patient Registration (Today's OPD)</h1>
        <button
          className="bg-linear-to-r from-blue-500 to-blue-700 text-white px-4 sm:px-6 py-2 rounded-xl font-semibold shadow hover:scale-105 transition-transform text-sm sm:text-base whitespace-nowrap"
          onClick={() => setModalOpen(true)}
        >
          + Register Patient
        </button>
      </div>

      {/* Desktop Table View - Hidden on mobile */}
      <div className="hidden md:block w-full overflow-x-auto rounded-2xl shadow bg-white/80 border border-blue-100 mt-2">
        <Table size="small" aria-label="registered patients table">
          <TableHead>
            <TableRow sx={{ background: '#eff6ff' }}>
              <TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }}>Patient Name</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }}>Age</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }}>Gender</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }}>Phone</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }}>Address</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }}>Doctor</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }}>Complaint/Symptoms</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }}>Registration Date</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }} align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {patients.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ color: '#60a5fa', py: 4 }}>
                  No patients registered today.
                </TableCell>
              </TableRow>
            ) : (
              patients.map((pat, idx) => (
                <TableRow key={idx} hover sx={{ borderColor: '#dbeafe' }}>
                  <TableCell>{pat.name}</TableCell>
                  <TableCell>{pat.age}</TableCell>
                  <TableCell>{pat.gender}</TableCell>
                  <TableCell>{pat.phone}</TableCell>
                  <TableCell>{pat.address}</TableCell>
                  <TableCell>{pat.doctor}</TableCell>
                  <TableCell>{pat.complaint}</TableCell>
                  <TableCell>
                    {new Date(pat.registeredAt).toLocaleDateString("en-GB")}
                  </TableCell>
                  <TableCell align="center">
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
        {patients.length === 0 ? (
          <div className="bg-white/80 rounded-2xl shadow border border-blue-100 p-6 text-center text-blue-400">
            No patients registered today.
          </div>
        ) : (
          patients.map((pat, idx) => (
            <div key={idx} className="bg-white/80 rounded-2xl shadow border border-blue-100 p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-blue-100 pb-2">
                <h3 className="font-bold text-blue-700 text-lg">{pat.name}</h3>
                <span className="text-xs text-blue-500 bg-blue-50 px-2 py-1 rounded">{pat.registrationDate}</span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex">
                  <span className="font-semibold text-blue-600 w-32">Age:</span>
                  <span className="text-gray-700">{pat.age}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold text-blue-600 w-32">Gender:</span>
                  <span className="text-gray-700">{pat.gender}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold text-blue-600 w-32">Phone:</span>
                  <span className="text-gray-700">{pat.phone}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold text-blue-600 w-32">Address:</span>
                  <span className="text-gray-700 wrap-break-word">{pat.address}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold text-blue-600 w-32">Doctor:</span>
                  <span className="text-gray-700">{pat.doctor}</span>
                </div>
                <div className="flex ">
                  <span className="font-semibold text-blue-600 mb-1">Complaint/Symptoms:</span>
                  <span className="text-gray-700 ">{pat.complaint}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>



      {/* Modal Form */}
      {modalOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30 px-2">
          <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-6 w-full max-w-2xl border border-blue-100 relative max-h-[95vh] overflow-y-auto">
            <button
              className="absolute top-2 right-2 sm:top-3 sm:right-3 text-blue-400 hover:text-blue-700 text-xl font-bold"
              onClick={() => setModalOpen(false)}
              aria-label="Close modal"
            >
              ×
            </button>
            <h2 className="text-lg sm:text-xl font-bold text-blue-700 mb-4">Register Patient</h2>
            <Formik
              initialValues={{
                patientName: "",
                age: "",
                gender: "",
                phone: "",
                address: "",
                hospital: "",
                doctorId: "",
                doctor: "",
                complaint: "",
              }}
              validationSchema={validationSchema}
              onSubmit={async (values, { resetForm }) => {
                // Find doctor name by id
                const selectedDoc = Array.isArray(doctors) ? doctors.find(doc => doc._id === values.doctorId) : null;
                const doctorName = selectedDoc ? selectedDoc.name : "";
                await addPatient({
                  name: values.patientName, // Backend expects 'name'
                  age: values.age,
                  gender: values.gender,
                  phone: values.phone,
                  address: values.address,
                  hospital: values.hospital,
                  doctorId: values.doctorId,
                  doctor: doctorName,
                  complaint: values.complaint,
                  registeredAt: today
                });
                setModalOpen(false);
                resetForm();
                fetchAllPatients();
              }}
            >
              {({ isSubmitting, values, setFieldValue }) => (
                <Form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-4">
                    <div>
                      <label className="block text-blue-500 mb-1">Patient Name</label>
                      <Field name="patientName" className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm" />
                      <ErrorMessage name="patientName" component="div" className="text-xs text-red-500 mt-1" />
                    </div>
                    <div>
                      <label className="block text-blue-500 mb-1">Age</label>
                      <Field name="age" type="number" className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm" />
                      <ErrorMessage name="age" component="div" className="text-xs text-red-500 mt-1" />
                    </div>
                    <div>
                      <label className="block text-blue-500 mb-1">Gender</label>
                      <Field as="select" name="gender" className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm">
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </Field>
                      <ErrorMessage name="gender" component="div" className="text-xs text-red-500 mt-1" />
                    </div>
                    <div>
                      <label className="block text-blue-500 mb-1">Phone</label>
                      <Field name="phone" className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm" />
                      <ErrorMessage name="phone" component="div" className="text-xs text-red-500 mt-1" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-4">
                    <div>
                      <label className="block text-blue-500 mb-1">Address</label>
                      <Field name="address" className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm" />
                      <ErrorMessage name="address" component="div" className="text-xs text-red-500 mt-1" />
                    </div>
                    <div>
                      <label className="block text-blue-500 mb-1">Hospital</label>
                      <Field as="select" name="hospital" className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm"
                        onChange={e => {
                          setFieldValue('hospital', e.target.value);
                          setSelectedHospital(e.target.value);
                          setFieldValue('doctor', '');
                        }}
                      >
                        <option value="">Select Hospital</option>
                        {Array.isArray(hospitals) && hospitals.map((hosp, idx) => (
                          <option key={idx} value={hosp.name}>{hosp.name}</option>
                        ))}
                      </Field>
                      <ErrorMessage name="hospital" component="div" className="text-xs text-red-500 mt-1" />
                    </div>
                    <div>
                      <label className="block text-blue-500 mb-1">Doctor</label>
                      <Field as="select" name="doctorId" className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm"
                        onChange={e => {
                          setFieldValue('doctorId', e.target.value);
                          // Set doctor name for display (optional, not sent to API directly)
                          const selectedDoc = Array.isArray(doctors) ? doctors.find(doc => doc._id === e.target.value) : null;
                          setFieldValue('doctor', selectedDoc ? selectedDoc.name : '');
                        }}
                      >
                        <option value="">Select Doctor</option>
                        {Array.isArray(doctors) && doctors.filter(doc => doc.hospital === values.hospital).map((doc, idx) => (
                          <option key={doc._id || idx} value={doc._id}>{doc.name}</option>
                        ))}
                      </Field>
                      <ErrorMessage name="doctorId" component="div" className="text-xs text-red-500 mt-1" />
                    </div>
                    <div>
                      <label className="block text-blue-500 mb-1">Complaint / Symptoms</label>
                      <Field as="textarea" name="complaint" rows={3} className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm resize-none" />
                      <ErrorMessage name="complaint" component="div" className="text-xs text-red-500 mt-1" />
                    </div>
                    <div>
                      <label className="block text-blue-500 mb-1">Registration Date</label>
                      <input type="date" value={today} disabled className="w-full px-3 py-2 rounded-lg border border-blue-200 bg-gray-100 text-gray-500 outline-none text-sm" />
                    </div>
                  </div>
                  <div className="md:col-span-2 flex justify-end mt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-8 py-2 rounded-xl bg-linear-to-r from-blue-500 to-blue-700 text-white font-bold shadow hover:scale-105 transition-transform text-base"
                    >
                      Register Patient
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      )}

      {/* Registered Patients Table */}


    </div>
  );
}

export default RegisterPatient;
