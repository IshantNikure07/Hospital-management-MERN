const Doctor = require("../models/doctor");
const bcrypt = require("bcryptjs");
const hospital = require("../models/hospital");

// @desc    Add a new doctor
// @route   POST /api/doctor/add
// @access  Public (can be protected later)
const addDoctor = async (req, res) => {
  try {
    const { name, email, password, specialization, phone, hospitalId , hospital } = req.body;

    // Check if doctor already exists
    const existingDoctor = await Doctor.findOne({ email });
    if (existingDoctor) {
      return res.status(400).json({ message: "Somthing went wrong try another email" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new doctor
    const doctor = await Doctor.create({
      name,
      email,
      password: hashedPassword,
      specialization,
      phone,
      hospitalId,
      hospital,
    });

    res.status(201).json({
      success: true,
      message: "Doctor added successfully",
      doctor: {
        _id: doctor._id,
        name: doctor.name,
        email: doctor.email,
        specialization: doctor.specialization,
        phone: doctor.phone,
        hospitalId: doctor.hospitalId,
        hospital: doctor.hospital,
      },
    });
  } catch (error) {
    console.error("Error adding doctor:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Get all doctors
// @route   GET /api/doctor/all
// @access  Public
const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find().select("-password");
    res.status(200).json(
      {
        success: true,
        doctors,
      }
    );
  } catch (error) {
    console.error("Error fetching doctors:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Get doctor by ID
// @route   GET /api/doctor/:id
// @access  Public
const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id).select("-password");
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    res.status(200).json(doctor);
  } catch (error) {
    console.error("Error fetching doctor:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get all doctors by hospital ID
const getDoctorsByHospital = async (req, res) => {
  try {
    const { hospitalId } = req.params;
    const doctors = await Doctor.find({ hospitalId }).select("-password");
    res.status(200).json({ success: true, doctors });
  } catch (error) {
    console.error("Error fetching doctors by hospital:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  addDoctor,
  getAllDoctors,
  getDoctorById,
  getDoctorsByHospital,
};

