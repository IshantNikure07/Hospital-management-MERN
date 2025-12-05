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

// GET /api/patient/:id - Get patient by ID
router.get("/:id", protect, adminOnly, getPatientById);

module.exports = router;

