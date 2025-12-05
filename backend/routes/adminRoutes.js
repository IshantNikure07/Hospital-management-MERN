
const express = require("express");
const router = express.Router();
const { protect, adminOnly } = require("../middleware/auth");
const {
  addDoctor,
  getAllDoctors,
  getDoctorById,
} = require("../controllers/doctorController");
const {
  addHospital,
  getAllHospitals,
  getHospitalById,
} = require("../controllers/hospitalController");
const {
  addMedicine,
  getAllMedicines,
} = require("../controllers/medicineController");

// Admin-only routes for managing doctors
router.post("/doctor/add", protect, adminOnly, addDoctor);
router.get("/doctor/all", protect, adminOnly, getAllDoctors);
router.get("/doctor/:id", protect, adminOnly, getDoctorById);

// Admin-only routes for managing hospitals
router.post("/hospital/add", protect, adminOnly, addHospital);
router.get("/hospital/all", protect, adminOnly, getAllHospitals);
router.get("/hospital/:id", protect, adminOnly, getHospitalById);

// Admin-only routes for managing medicines
router.post("/medicine/add", protect, adminOnly, addMedicine);
router.get("/medicine/all", protect, adminOnly, getAllMedicines);

module.exports = router;

