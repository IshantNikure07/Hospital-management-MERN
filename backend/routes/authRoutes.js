const express = require("express");
const router = express.Router();
const { doctorLogin, adminLogin, registerAdmin } = require("../controllers/authController");

// POST /api/auth/doctor/login
router.post("/doctor/login", doctorLogin);

// POST /api/auth/admin/login
router.post("/admin/login", adminLogin);

// POST /api/auth/admin/register
router.post("/admin/register", registerAdmin);

module.exports = router;