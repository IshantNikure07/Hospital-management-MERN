import React, { useState } from "react";
import { Formik, Form, FieldArray } from "formik";
import * as Yup from "yup";
import Modal from '@mui/material/Modal';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import PersonIcon from '@mui/icons-material/Person';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';

// Dummy data for today's patients
const todayPatients = [
  {
    id: 1,
    name: "Amit Kumar",
    age: 32,
    gender: "Male",
    complaint: "Fever, headache",
    registrationTime: "10:15 AM",
  },
  {
    id: 2,
    name: "Priya Singh",
    age: 24,
    gender: "Female",
    complaint: "Cough, sore throat",
    registrationTime: "11:05 AM",
  },
];

// Dummy medicines (pre-added by admin)
const medicinesList = [
  "Paracetamol",
  "Amoxycillin",
  "Ibuprofen",
  "Cetirizine",
];

// Validation schema for prescription form
const prescriptionValidationSchema = Yup.object({
  medicines: Yup.array()
    .of(
      Yup.object({
        medicine: Yup.string().required("Medicine is required"),
        dosage: Yup.string().required("Dosage is required"),
        duration: Yup.string().required("Duration is required"),
        notes: Yup.string(),
      })
    )
    .min(1, "At least one medicine is required"),
});

const Patients = () => {
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [prescriptionOpen, setPrescriptionOpen] = useState(false);
  const [prescriptions, setPrescriptions] = useState([]);

  // Open prescription modal for selected patient
  const handleOpenPrescription = (patient) => {
    setSelectedPatient(patient);
    setPrescriptionOpen(true);
  };

  // Save prescription
  const handleSavePrescription = (values) => {
    setPrescriptions([
      ...prescriptions,
      {
        patientId: selectedPatient.id,
        patientName: selectedPatient.name,
        date: new Date().toISOString().slice(0, 10),
        medicines: values.medicines,
      },
    ]);
    setPrescriptionOpen(false);
    setSelectedPatient(null);
  };

  return (
    <div className="p-2 sm:p-6">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-linear-to-r from-blue-500 to-blue-700 p-3 rounded-xl shadow-lg">
            <LocalHospitalIcon sx={{ color: 'white', fontSize: 32 }} />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-blue-700">Today's Patients</h1>
            <p className="text-blue-500 text-sm">Manage consultations and prescriptions</p>
          </div>
        </div>
        <div className="flex gap-4 mt-4">
          <div className="bg-linear-to-br from-blue-50 to-blue-100 rounded-xl p-4 flex-1 border border-blue-200 shadow-sm">
            <div className="text-blue-600 text-sm font-medium">Total Patients</div>
            <div className="text-3xl font-bold text-blue-700 mt-1">{todayPatients.length}</div>
          </div>
          <div className="bg-linear-to-br from-green-50 to-green-100 rounded-xl p-4 flex-1 border border-green-200 shadow-sm">
            <div className="text-green-600 text-sm font-medium">Prescriptions Given</div>
            <div className="text-3xl font-bold text-green-700 mt-1">{prescriptions.length}</div>
          </div>
        </div>
      </div>

      {/* Patients Grid */}
      {todayPatients.length === 0 ? (
        <div className="bg-white/80 rounded-2xl shadow-lg border border-blue-100 p-12 text-center">
          <LocalHospitalIcon sx={{ fontSize: 64, color: '#93c5fd', mb: 2 }} />
          <p className="text-blue-400 text-lg">No patients registered today.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {todayPatients.map((pat) => (
            <div
              key={pat.id}
              className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-blue-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
            >
              {/* Card Header */}
              <div className="bg-linear-to-r from-blue-500 to-blue-700 p-4 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg">
                      <PersonIcon sx={{ fontSize: 28 }} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{pat.name}</h3>
                      <div className="flex gap-3 text-sm text-blue-100 mt-1">
                        <span>{pat.age} yrs</span>
                        <span>•</span>
                        <span>{pat.gender}</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                    <AccessTimeIcon sx={{ fontSize: 16 }} />
                    {pat.registrationTime}
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 space-y-4">
                {/* Complaint Section */}
                <div className="bg-linear-to-br from-orange-50 to-orange-100 rounded-xl p-4 border border-orange-200">
                  <div className="flex items-start gap-2">
                    <MedicalServicesIcon sx={{ color: '#ea580c', fontSize: 20, mt: 0.3 }} />
                    <div className="flex-1">
                      <div className="text-orange-700 font-semibold text-sm mb-1">Chief Complaint</div>
                      <div className="text-orange-900 font-medium">{pat.complaint}</div>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <button
                  onClick={() => handleOpenPrescription(pat)}
                  className="w-full bg-linear-to-r from-blue-500 to-blue-700 text-white py-3 rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <MedicalServicesIcon sx={{ fontSize: 20 }} />
                  Give Prescription
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Prescription Modal */}
      <Modal open={prescriptionOpen} onClose={() => setPrescriptionOpen(false)}>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-2xl p-4 sm:p-6 w-[95%] max-w-3xl border border-blue-100 max-h-[90vh] overflow-y-auto">
          {/* Modal Header */}
          <div className="bg-linear-to-r from-blue-500 to-blue-700 -m-4 sm:-m-6 mb-6 p-4 sm:p-6 rounded-t-2xl text-white">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg">
                  <MedicalServicesIcon sx={{ fontSize: 28 }} />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold">Write Prescription</h2>
                  <p className="text-blue-100 text-sm mt-1">Patient: {selectedPatient?.name}</p>
                </div>
              </div>
              <IconButton onClick={() => setPrescriptionOpen(false)} sx={{ color: 'white' }}>
                <CloseIcon />
              </IconButton>
            </div>
          </div>

          {/* Patient Info Card */}
          <div className="bg-linear-to-br from-blue-50 to-blue-100 rounded-xl p-4 mb-6 border border-blue-200">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
              <div>
                <div className="text-blue-600 font-medium">Age</div>
                <div className="text-blue-900 font-bold text-lg">{selectedPatient?.age} yrs</div>
              </div>
              <div>
                <div className="text-blue-600 font-medium">Gender</div>
                <div className="text-blue-900 font-bold text-lg">{selectedPatient?.gender}</div>
              </div>
              <div className="col-span-2">
                <div className="text-blue-600 font-medium">Time</div>
                <div className="text-blue-900 font-bold text-lg">{selectedPatient?.registrationTime}</div>
              </div>
              <div className="col-span-2 sm:col-span-4">
                <div className="text-orange-600 font-medium">Chief Complaint</div>
                <div className="text-orange-900 font-bold">{selectedPatient?.complaint}</div>
              </div>
            </div>
          </div>

          {/* Prescription Form with Formik */}
          <Formik
            initialValues={{
              medicines: [{ medicine: "", dosage: "", duration: "", notes: "" }],
            }}
            validationSchema={prescriptionValidationSchema}
            onSubmit={(values) => {
              handleSavePrescription(values);
            }}
          >
            {({ values, errors, touched, setFieldValue }) => (
              <Form>
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-blue-700 mb-3 flex items-center gap-2">
                    <MedicalServicesIcon sx={{ fontSize: 20 }} />
                    Medicines
                  </h3>
                  <FieldArray name="medicines">
                    {({ push, remove }) => (
                      <div className="space-y-3">
                        {values.medicines.map((med, idx) => (
                          <div key={idx} className="bg-linear-to-br from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-sm font-bold text-gray-700">Medicine #{idx + 1}</span>
                              {values.medicines.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => remove(idx)}
                                  className="text-red-500 hover:text-red-700 transition-colors"
                                >
                                  <DeleteOutlineIcon sx={{ fontSize: 20 }} />
                                </button>
                              )}
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div className="sm:col-span-2">
                                <label className="block text-blue-600 text-sm font-medium mb-1">Medicine Name *</label>
                                <select
                                  name={`medicines.${idx}.medicine`}
                                  value={med.medicine}
                                  onChange={(e) => setFieldValue(`medicines.${idx}.medicine`, e.target.value)}
                                  className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm bg-white"
                                >
                                  <option value="">Select Medicine</option>
                                  {medicinesList.map((m, i) => (
                                    <option key={i} value={m}>{m}</option>
                                  ))}
                                </select>
                                {errors.medicines?.[idx]?.medicine && touched.medicines?.[idx]?.medicine && (
                                  <div className="text-red-500 text-xs mt-1">{errors.medicines[idx].medicine}</div>
                                )}
                              </div>
                              <div>
                                <label className="block text-blue-600 text-sm font-medium mb-1">Dosage *</label>
                                <input
                                  type="text"
                                  name={`medicines.${idx}.dosage`}
                                  placeholder="e.g. 1-0-1"
                                  value={med.dosage}
                                  onChange={(e) => setFieldValue(`medicines.${idx}.dosage`, e.target.value)}
                                  className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm"
                                />
                                {errors.medicines?.[idx]?.dosage && touched.medicines?.[idx]?.dosage && (
                                  <div className="text-red-500 text-xs mt-1">{errors.medicines[idx].dosage}</div>
                                )}
                              </div>
                              <div>
                                <label className="block text-blue-600 text-sm font-medium mb-1">Duration *</label>
                                <input
                                  type="text"
                                  name={`medicines.${idx}.duration`}
                                  placeholder="e.g. 5 days"
                                  value={med.duration}
                                  onChange={(e) => setFieldValue(`medicines.${idx}.duration`, e.target.value)}
                                  className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm"
                                />
                                {errors.medicines?.[idx]?.duration && touched.medicines?.[idx]?.duration && (
                                  <div className="text-red-500 text-xs mt-1">{errors.medicines[idx].duration}</div>
                                )}
                              </div>
                              <div className="sm:col-span-2">
                                <label className="block text-blue-600 text-sm font-medium mb-1">Notes (Optional)</label>
                                <input
                                  type="text"
                                  name={`medicines.${idx}.notes`}
                                  placeholder="Additional instructions..."
                                  value={med.notes}
                                  onChange={(e) => setFieldValue(`medicines.${idx}.notes`, e.target.value)}
                                  className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm"
                                />
                              </div>
                            </div>
                          </div>
                        ))}

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-blue-100">
                          <button
                            type="button"
                            onClick={() => push({ medicine: "", dosage: "", duration: "", notes: "" })}
                            className="flex-1 bg-white border-2 border-blue-500 text-blue-700 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
                          >
                            <MedicalServicesIcon sx={{ fontSize: 20 }} />
                            Add Another Medicine
                          </button>
                          <button
                            type="submit"
                            className="flex-1 bg-linear-to-r from-blue-500 to-blue-700 text-white py-3 rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-200"
                          >
                            Save Prescription
                          </button>
                        </div>
                      </div>
                    )}
                  </FieldArray>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </Modal>

      {/* Saved Prescriptions Section */}
      {prescriptions.length > 0 && (
        <div className="mt-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-linear-to-r from-green-500 to-green-700 p-3 rounded-xl shadow-lg">
              <MedicalServicesIcon sx={{ color: 'white', fontSize: 28 }} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-blue-700">Saved Prescriptions</h2>
              <p className="text-blue-500 text-sm">Today's completed consultations</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {prescriptions.map((pres, idx) => (
              <div
                key={idx}
                className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-green-100 overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                {/* Prescription Header */}
                <div className="bg-linear-to-r from-green-500 to-green-700 p-4 text-white">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg">
                        <PersonIcon sx={{ fontSize: 24 }} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold">{pres.patientName}</h3>
                        <p className="text-green-100 text-sm">Prescription Date: {pres.date}</p>
                      </div>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
                      ✓ Completed
                    </div>
                  </div>
                </div>

                {/* Prescription Body */}
                <div className="p-4">
                  <h4 className="text-blue-700 font-bold mb-3 flex items-center gap-2">
                    <MedicalServicesIcon sx={{ fontSize: 18 }} />
                    Prescribed Medicines
                  </h4>
                  <div className="space-y-3">
                    {pres.medicines.map((m, i) => (
                      <div
                        key={i}
                        className="bg-linear-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200"
                      >
                        <div className="flex items-start gap-3">
                          <div className="bg-blue-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0">
                            {i + 1}
                          </div>
                          <div className="flex-1">
                            <div className="font-bold text-blue-900 text-lg mb-2">{m.medicine}</div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
                              <div>
                                <span className="text-blue-600 font-medium">Dosage:</span>
                                <span className="text-blue-900 font-semibold ml-2">{m.dosage}</span>
                              </div>
                              <div>
                                <span className="text-blue-600 font-medium">Duration:</span>
                                <span className="text-blue-900 font-semibold ml-2">{m.duration}</span>
                              </div>
                              {m.notes && (
                                <div className="sm:col-span-3">
                                  <span className="text-blue-600 font-medium">Notes:</span>
                                  <span className="text-blue-900 ml-2">{m.notes}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Patients;
