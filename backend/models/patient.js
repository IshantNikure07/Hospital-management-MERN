// models/Patient.js
const mongoose = require("mongoose");

const PatientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
  complaint: { type: String, required: true },

  doctor: {              // ✅ Assigned Doctor
    type: mongoose.Schema.Types.ObjectId,
    ref: "Doctor",
    required: true
  },

  hospital: { type: String, required: true }, // tum string hi use kar rahe ho

  registeredAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = mongoose.model("Patient", PatientSchema);
