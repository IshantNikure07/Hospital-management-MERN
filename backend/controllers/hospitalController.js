const Hospital = require("../models/hospital");

const addHospital = async (req, res) => {
    try {
      const { name, address, phone } = req.body;
      const existingHospital = await Hospital.findOne({ name });
      if (existingHospital) {
        return res.status(400).json({ message: "Hospital already exists" });
      }
      
      const hospital = await Hospital.create({
        name,
        address,
        phone,
      });

      res.status(201).json({
        success: true,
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

// @route   GET /api/hospital/all

const getAllHospitals = async (req, res) => {
    try {
      const hospitals = await Hospital.find();
      res.status(200).json(
        {
          success: true,
          hospitals,
        }
      );
    } catch (error) {
      console.error("Error fetching hospitals:", error);
      res.status(500).json({ message: "Server error", error: error.message });
    }
  };
  
// @route   GET /api/hospital/:id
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
