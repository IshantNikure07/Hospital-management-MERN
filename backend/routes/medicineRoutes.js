const express = require("express");
const { protect, adminOnly } = require("../middleware/auth");
const router = express.Router();
const {
  addMedicine,
  getAllMedicines,
} = require("../controllers/medicineController");

// POST /api/medicine/addmedicine - Add a new medicine
router.post("/add" , protect, adminOnly , addMedicine);

// GET /api/medicine/allmedicines - Get all medicines
router.get("/all" , protect, adminOnly , getAllMedicines);

module.exports = router;
