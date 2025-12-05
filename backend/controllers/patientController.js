const Patient = require("../models/patient");

const addPatient = async (req, res) => {
    try {
        const { name, age, gender, complaint, phone, address, hospital, doctor , doctorId } = req.body;
        const existingPatient = await Patient.findOne({ name });
        if (existingPatient) {
          return res.status(400).json({ message: "Patient already exists" });
        }
        
        const patient = await Patient.create({
          name,
          age,
          gender,
          complaint,
          phone,
          address,
          hospital,
          doctor,
          doctorId,
        });
    
        res.status(201).json({
          success: true,
          message: "Patient added successfully",
          patient: {
            _id: patient._id,
            name: patient.name,
            age: patient.age,
            gender: patient.gender,
            complaint: patient.complaint,
            phone: patient.phone,
            address: patient.address,
            hospital: patient.hospital,
            doctor: patient.doctor,
            doctorId: patient.doctorId,
            registeredAt: patient.registeredAt,
          },
        });
      }
      catch (error) {
        console.error("Error adding patient:", error);
        res.status(500).json({ message: "Server error", error: error.message });
      }
  };
  
// @route   GET /api/patient/all
const getAllPatients = async (req, res) => {
    try {
        const patients = await Patient.find();
        res.status(200).json(
          {
            success: true,
            patients,
          }
        );
      } catch (error) {
        console.error("Error fetching patients:", error);
        res.status(500).json({ message: "Server error", error: error.message });
      }
  };
  
// @route   GET /api/patient/:id
const getPatientById = async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id);
        if (!patient) {
          return res.status(404).json({ message: "Patient not found" });
        }
        res.status(200).json(patient);
      }
      catch (error) {
        console.error("Error fetching patient:", error);
        res.status(500).json({ message: "Server error", error: error.message });
      }
  };
  
  module.exports = {
    addPatient,
    getAllPatients,
    getPatientById,
  };
  
