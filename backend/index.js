const express = require("express");
const cors = require("cors");
const connectDB = require("./config/connectDB");
const authRoutes = require("./routes/authRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const medicineRoutes = require("./routes/medicineRoutes");
const hospitalRoutes = require("./routes/hospitalRoutes");
const patientRoutes = require("./routes/patientRoutes");
require("dotenv").config();

// ===== App Init =====
const app = express();

// ===== Middlewares =====
app.use(cors());
app.use(express.json());


// ===== MongoDB Connection =====
connectDB();

// ===== Test Route =====
app.get("/", (req, res) => {
  res.send("Hospital Management Backend is Running...");
});

// ===== Routes =====
app.use("/api/auth", authRoutes);
app.use("/api/doctor", doctorRoutes);
app.use("/api/medicine", medicineRoutes);
app.use("/api/hospital", hospitalRoutes);
app.use("/api/patient", patientRoutes);

// ===== Server Listen =====
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
