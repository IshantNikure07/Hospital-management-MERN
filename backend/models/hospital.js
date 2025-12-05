// models/Hospital.js
const mongoose = require("mongoose");

const HospitalSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    address: String,
    phone: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Hospital", HospitalSchema);
