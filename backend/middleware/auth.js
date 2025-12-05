const jwt = require("jsonwebtoken");
const Doctor = require("../models/doctor");
const Admin = require("../models/admin");

// Protect routes
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      if (decoded.role === "doctor") {
        req.user = await Doctor.findById(decoded.id).select("-password");
      } else if (decoded.role === "admin") {
        req.user = await Admin.findById(decoded.id).select("-password");
      }

      next();
    } catch (error) {
      return res.status(401).json({ message: "Not authorized, token failed" });
    }
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }
};

// Admin only access
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "Access denied. Admin only." });
  }
};

// Doctor only access
const doctorOnly = (req, res, next) => {
  if (req.user && req.user.role === "doctor") {
    next();
  } else {
    res.status(403).json({ message: "Access denied. Doctor only." });
  }
};

module.exports = { protect, adminOnly, doctorOnly };