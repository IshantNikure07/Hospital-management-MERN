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
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['doctor'],
    default: 'doctor'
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
  hospital: {
    type: String,
    required: true,
  },
  hospitalId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Hospital",
    required: true,
  },
}, { timestamps: true });

module.exports = mongoose.model("Doctor", DoctorSchema);
