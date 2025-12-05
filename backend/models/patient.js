// models/Patient.js
const mongoose = require("mongoose");

const PatientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
  phone: { type: String, required: true },
  complaint: { type: String, required: true },
  address: { type: String, required: true },
  hospital: { type: String, required: true },
  doctorId: {            // ✅ Assigned Doctor
    type: mongoose.Schema.Types.ObjectId,
    ref: "Doctor",
    required: true
  },
  doctor: {              // ✅ Assigned Doctor
    type: String,
    required: true
  },
  registeredAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = mongoose.model("Patient", PatientSchema);
