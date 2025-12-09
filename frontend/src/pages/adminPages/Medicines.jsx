

import React, { useEffect, useState } from "react";
import useMedicine from "../../hooks/medicine/useMedicine";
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

const initialMedicines = [
  {
    name: "Paracetamol",
    genericName: "Acetaminophen",
    strengthType: "Tablet",
    company: "Cipla",
  },
  {
    name: "Amoxycillin",
    genericName: "Amoxycillin",
    strengthType: "Syrup",
    company: "Sun Pharma",
  },
];

const validationSchema = Yup.object({
  name: Yup.string().required("Medicine Name is required"),
  genericName: Yup.string().required("Generic Name is required"),
  strength: Yup.string().required("Strength is required"),
  type: Yup.string().oneOf(["Tablet", "Syrup", "Injection"], "Select a valid type").required("Strength Type is required"),
  company: Yup.string().required("Company is required"),
});

const Medicines = () => {
  const { medicines, loading, fetchAllMedicines, addMedicine } = useMedicine();
  const [modalOpen, setModalOpen] = useState(false);
  useEffect(() => {
    fetchAllMedicines();
  }, []);

  return (
    <div className="p-2 sm:p-6 ">
      <div className="flex flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-blue-700">Medicines</h1>
        <button
          className="bg-linear-to-r from-blue-500 to-blue-700 text-white px-4 sm:px-6 py-2 rounded-xl font-semibold shadow hover:scale-105 transition-transform text-sm sm:text-base"
          onClick={() => setModalOpen(true)}
        >
          <AddIcon className="mr-1" /> Add Medicine
        </button>
      </div>

      {/* Desktop Table View - Hidden on mobile */}
      <div className="hidden md:block w-full overflow-x-auto rounded-2xl shadow bg-white/80 border border-blue-100 mt-2">
        <Table size="small" aria-label="medicines table">
          <TableHead>
            <TableRow sx={{ background: '#eff6ff' }}>
              <TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }}>Name</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }}>Generic Name</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }}>Strength </TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }}>Type</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }}>Company</TableCell>
                            <TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }} align="center">Actions</TableCell>
              
            </TableRow>
          </TableHead>
          <TableBody>
            {medicines.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ color: '#60a5fa', py: 4 }}>
                  No medicines found.
                </TableCell>
              </TableRow>
            ) : (
              medicines.map((med, idx) => (
                <TableRow key={idx} hover sx={{ borderColor: '#dbeafe' }}>
                  <TableCell>{med.name}</TableCell>
                  <TableCell>{med.genericName}</TableCell>
                  <TableCell>{med.strength}</TableCell>
                  <TableCell>{med.type}</TableCell>
                  <TableCell>{med.company}</TableCell>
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
        {medicines.length === 0 ? (
          <div className="bg-white/80 rounded-2xl shadow border border-blue-100 p-6 text-center text-blue-400">
            No medicines found.
          </div>
        ) : (
          medicines.map((med, idx) => (
            <div key={idx} className="bg-white/80 rounded-2xl shadow border border-blue-100 p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-blue-100 pb-2">
                <h3 className="font-bold text-blue-700 text-lg">{med.name}</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex">
                  <span className="font-semibold text-blue-600 w-32">Generic Name:</span>
                  <span className="text-gray-700 break-all">{med.genericName}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold text-blue-600 w-32">Strength </span>
                  <span className="text-gray-700">{med.strength}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold text-blue-600 w-32">Type:</span>
                  <span className="text-gray-700">{med.type}</span>
                </div>
                <div className="flex">
                  <span className="font-semibold text-blue-600 w-32">Company:</span>
                  <span className="text-gray-700">{med.company}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>


      {/* Modal for Add Medicine */}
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
            <h2 className="text-lg sm:text-xl font-bold text-blue-700 mb-4">Add Medicine</h2>
            <Formik
              initialValues={{
                name: "",
                genericName: "",
                type: "Tablet",
                strength: "",
                company: "",
              }}
              validationSchema={validationSchema}
              onSubmit={async (values, { resetForm }) => {
                await addMedicine(values);
                setModalOpen(false);
                resetForm();
              }}
            >
              {({ errors, touched }) => (
                <Form className="flex flex-col gap-3 sm:gap-4">
                  <div>
                    <label className="block text-blue-500 mb-1">Medicine Name</label>
                    <Field name="name" className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm" />
                    <ErrorMessage name="name" component="div" className="text-xs text-red-500 mt-1" />
                  </div>
                  <div>
                    <label className="block text-blue-500 mb-1">Generic Name</label>
                    <Field name="genericName" className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm" />
                    <ErrorMessage name="genericName" component="div" className="text-xs text-red-500 mt-1" />
                  </div>
                  <div>
                    <label className="block text-blue-500 mb-1">Strength</label>
                    <Field name="strength" className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm" />
                    <ErrorMessage name="strength" component="div" className="text-xs text-red-500 mt-1" />
                  </div>

                  <div>

                    <label className="block text-blue-500 mb-1">Type</label>
                    <Field as="select" name="strengthType" className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm">
                      <option value="Tablet">Tablet</option>
                      <option value="Syrup">Syrup</option>
                      <option value="Injection">Injection</option>
                    </Field>
                    <ErrorMessage name="strengthType" component="div" className="text-xs text-red-500 mt-1" />
                  </div>
                  <div>
                    <label className="block text-blue-500 mb-1">Company</label>
                    <Field name="company" className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm" />
                    <ErrorMessage name="company" component="div" className="text-xs text-red-500 mt-1" />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2 rounded-xl bg-linear-to-r from-blue-500 to-blue-700 text-white font-bold shadow hover:scale-105 transition-transform text-sm"
                  >
                    Add Medicine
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

export default Medicines;
