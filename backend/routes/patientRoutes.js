const express = require("express");
const { protect, adminOnly } = require("../middleware/auth");
const router = express.Router();
const {
  addPatient,
  getAllPatients,
  getPatientById,
} = require("../controllers/patientController");

// POST /api/patient/add - Add a new patient
router.post("/add", protect, adminOnly , addPatient);

// GET /api/patient/all - Get all patients
router.get("/all", protect, adminOnly, getAllPatients);

router.get("/doctor/all",  getAllPatients);



// GET /api/patient/:id - Get patient by ID
router.get("/:id", protect, adminOnly, getPatientById);

// GET /api/patient/hospital/:hospitalId/doctors - Get all doctors under a hospital
const { getDoctorsByHospital } = require("../controllers/doctorController");
router.get("/hospital/:hospitalId/doctors", getDoctorsByHospital);

module.exports = router;

