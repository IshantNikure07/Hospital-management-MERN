require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/connectDB");
// const adminRoutes = require("./routes/adminRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const medicineRoutes = require("./routes/medicineRoutes");
const hospitalRoutes = require("./routes/hospitalRoutes");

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

// ===== Routes (Baad me yahan add karenge) =====
// app.use("/api/auth", require("./routes/authRoutes"));
// app.use("/api/admin", adminRoutes);
app.use("/api/doctor", doctorRoutes);
app.use("/api/medicine", medicineRoutes);
app.use("/api/hospital", hospitalRoutes);

// ===== Server Listen =====
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
