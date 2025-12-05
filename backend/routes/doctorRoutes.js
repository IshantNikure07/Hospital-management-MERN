const express = require("express");
const { protect, adminOnly } = require("../middleware/auth");
const router = express.Router();
const {
  addDoctor,
  getAllDoctors,
  getDoctorById,
} = require("../controllers/doctorController");

// POST /api/doctor/add - Add a new doctor
router.post("/add", protect, adminOnly , addDoctor);

// GET /api/doctor/all - Get all doctors
router.get("/all" , protect, adminOnly, getAllDoctors);

// GET /api/doctor/:id - Get doctor by ID
router.get("/:id" , protect, adminOnly, getDoctorById);

module.exports = router;
