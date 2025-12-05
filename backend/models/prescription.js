// models/Prescription.js
const mongoose = require("mongoose");

const PrescriptionSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true
  },

  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Doctor",
    required: true
  },

  medicines: [
    {
      medicine: { type: String, required: true }, // dropdown se
      dosage: { type: String, required: true },   // 1-0-1
      duration: { type: String, required: true }, // 5 days
      note: { type: String }
    }
  ],

  date: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = mongoose.model("Prescription", PrescriptionSchema);
