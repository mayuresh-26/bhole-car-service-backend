// Path: car-service-backend/routes/userRoutes.js

const express = require("express");
const router = express.Router();
const User = require("../models/userModel");
const authMiddleware = require('../middleware/authMiddleware');
const verifyAdmin = require('../middleware/verifyAdmin');

// GET /api/users/all - Get a list of all users (Admin Only)
router.get("/all", authMiddleware, verifyAdmin, async (req, res) => {
  try {
    // Find all users but do not include their passwords in the response
    const allUsers = await User.find().select('-password');
    res.status(200).json(allUsers);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users" });
  }
});

module.exports = router;