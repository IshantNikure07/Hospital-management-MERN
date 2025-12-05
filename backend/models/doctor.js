// models/Doctor.js
const mongoose = require("mongoose");

const DoctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String, // manual or auto-generated
    required: true,
  },

  specialization: {
    type: String,
    required: true,
  },

  phone: {
    type: String,
    required: true,
     trim: true,
    maxlength: 20,
    match: [/^\+?[0-9\- ]{7,20}$/, 'Invalid phone number']
  },

  hospital: {   // ✅ String (for now) - Reference later on if needed.
    type: String,
    required: true,
  },
}, { timestamps: true });

module.exports = mongoose.model("Doctor", DoctorSchema);
