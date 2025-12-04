require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
// const connectDB = require("./config/connectDB");

// ===== App Init =====
const app = express();

// ===== Middlewares =====
app.use(cors());
app.use(express.json());

// ===== MongoDB Connection =====
// connectDB();

// ===== Test Route =====
app.get("/", (req, res) => {
  res.send("Hospital Management Backend is Running...");
});

// ===== Routes (Baad me yahan add karenge) =====
// app.use("/api/auth", require("./src/routes/auth.routes"));
// app.use("/api/admin", require("./src/routes/admin.routes"));
// app.use("/api/doctor", require("./src/routes/doctor.routes"));

// ===== Server Listen =====
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
