const express = require("express");
const router = express.Router();
const {
  addDoctor,
  getAllDoctors,
  getDoctorById,
} = require("../controllers/doctorController");

// POST /api/doctor/add - Add a new doctor
router.post("/add", addDoctor);

// GET /api/doctor/all - Get all doctors
router.get("/all", getAllDoctors);

// GET /api/doctor/:id - Get doctor by ID
router.get("/:id", getDoctorById);

module.exports = router;
