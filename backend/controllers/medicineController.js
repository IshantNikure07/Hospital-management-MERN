const Medicine = require("../models/medicine");

// @desc    Add a new medicine
// @route   POST /api/medicine/add
// @access  Public (can be protected later)
const addMedicine = async (req, res) => {
    try {
      const { name, genericName, strength, type, company } = req.body;

      // Check if medicine already exists
      const existingMedicine = await Medicine.findOne({ name });
      if (existingMedicine) {
        return res.status(400).json({ message: "Medicine already exists" });
      }

      // Create new medicine
      const medicine = await Medicine.create({
        name,
        genericName,
        strength,
        type,
        company,
      });

      res.status(201).json({
        success: true,
        message: "Medicine added successfully",
        medicine: {
          _id: medicine._id,
          name: medicine.name,
          genericName: medicine.genericName,
          strength: medicine.strength,
          type: medicine.type,},
      });
    } catch (error) {
      console.error("Error adding medicine:", error);
      res.status(500).json({ message: "Server error", error: error.message });
    }
  };

  // @desc    Get all medicines
  // @route   GET /api/medicine/all
  // @access  Public
  const getAllMedicines = async (req, res) => {
    try {
      const medicines = await Medicine.find();
      res.status(200).json(
        {
          success: true,
          medicines,
        }
        );
    } catch (error) {
      console.error("Error fetching medicines:", error);
      res.status(500).json({ message: "Server error", error: error.message });
    }
  };

  module.exports = {
    addMedicine,
    getAllMedicines,
  };
