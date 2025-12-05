const express = require("express");
const { protect, adminOnly } = require("../middleware/auth");
const router = express.Router();
const {
  addHospital,
  getAllHospitals,
  getHospitalById,
} = require("../controllers/hospitalController");

// POST /api/hospital/add - Add a new hospital
router.post("/add" , protect, adminOnly , addHospital);

// GET /api/hospital/all - Get all hospitals
router.get("/all", protect, getAllHospitals);

// GET /api/hospital/:id - Get hospital by ID
router.get("/:id", protect, adminOnly, getHospitalById);

module.exports = router;
