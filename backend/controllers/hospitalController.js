const Hospital = require("../models/hospital");

// @desc    Add a new hospital
// @route   POST /api/hospital/add
// @access  Public (can be protected later)
const addHospital = async (req, res) => {
    try {
      const { name, address, phone } = req.body;

      // Check if hospital already exists
      const existingHospital = await Hospital.findOne({ name });
      if (existingHospital) {
        return res.status(400).json({ message: "Hospital already exists" });
      }
      
      // Create new hospital
      const hospital = await Hospital.create({
        name,
        address,
        phone,
      });

      res.status(201).json({
        message: "Hospital added successfully",
        hospital: {
          _id: hospital._id,
          name: hospital.name,
          address: hospital.address,
          phone: hospital.phone,
        },
      });
    } catch (error) {
      console.error("Error adding hospital:", error);
      res.status(500).json({ message: "Server error", error: error.message });
    }
  };

// @desc    Get all hospitals
// @route   GET /api/hospital/all
// @access  Public
const getAllHospitals = async (req, res) => {
    try {
      const hospitals = await Hospital.find();
      res.status(200).json(hospitals);
    } catch (error) {
      console.error("Error fetching hospitals:", error);
      res.status(500).json({ message: "Server error", error: error.message });
    }
  };
  
// @desc    Get hospital by ID
// @route   GET /api/hospital/:id
// @access  Public
const getHospitalById = async (req, res) => {
    try {
        const hospital = await Hospital.findById(req.params.id);
        if (!hospital) {
          return res.status(404).json({ message: "Hospital not found" });
        }
        res.status(200).json(hospital);
      } catch (error) {
        console.error("Error fetching hospital:", error);
        res.status(500).json({ message: "Server error", error: error.message });
      }
  };

  module.exports = {
    addHospital,
    getAllHospitals,
    getHospitalById,
  };
