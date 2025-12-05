// models/Medicine.js
const mongoose = require("mongoose");

const MedicineSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    genericName: {
      type: String,
      required: true,
      trim: true,
    },

    strength: {
      type: String, // e.g. 250mg, 500mg, 5ml
      required: true,
      trim: true,
    },

    type: {
      type: String,
      required: true,
      enum: ["Tablet", "Syrup", "Injection"],
    },

    company: {
      type: String,
      required: true,
      trim: true,
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Medicine", MedicineSchema);
