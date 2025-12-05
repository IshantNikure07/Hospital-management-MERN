const express = require("express");
const router = express.Router();
const {
  addMedicine,
  getAllMedicines,
} = require("../controllers/medicineController");

// POST /api/medicine/addmedicine - Add a new medicine
router.post("/add", addMedicine);

// GET /api/medicine/allmedicines - Get all medicines
router.get("/all", getAllMedicines);

module.exports = router;
