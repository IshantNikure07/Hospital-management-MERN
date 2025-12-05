const express = require("express");
const router = express.Router();
const {
  addHospital,
  getAllHospitals,
  getHospitalById,
} = require("../controllers/hospitalController");

// POST /api/hospital/add - Add a new hospital
router.post("/add", addHospital);

// GET /api/hospital/all - Get all hospitals
router.get("/all", getAllHospitals);

// GET /api/hospital/:id - Get hospital by ID
router.get("/:id", getHospitalById);

module.exports = router;
