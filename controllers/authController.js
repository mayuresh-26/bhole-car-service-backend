// Path: car-service-backend/controllers/authController.js

const User = require("../models/userModel");
const bcrypt = require("bcryptjs"); // Using bcryptjs consistently
const jwt = require("jsonwebtoken");

// --- Register a new User ---
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check for missing fields
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please provide name, email, and password" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists with this email" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      isAdmin: false, // Explicitly set isAdmin to false for regular users
    });

    await newUser.save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    console.error("Registration error:", err);
    res.status(500).json({ message: "Server error during registration" });
  }
};

// --- Register a new Admin ---
const registerAdminUser = async (req, res) => {
  try {
    const { name, email, password, adminSecret } = req.body;

    // Check for missing fields
    if (!name || !email || !password || !adminSecret) {
      return res.status(400).json({ message: "Please provide name, email, password, and admin secret" });
    }

    // Use the secret from .env file for better security
    if (adminSecret !== process.env.ADMIN_SECRET) {
      return res.status(403).json({ message: "Invalid secret. Cannot register admin." });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Admin user already exists with this email" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const newAdmin = new User({
      name,
      email,
      password: hashedPassword,
      isAdmin: true, // Set isAdmin to true
    });

    await newAdmin.save();
    res.status(201).json({ message: "Admin registered successfully" });
  } catch (err) {
    console.error("Admin registration error:", err);
    res.status(500).json({ message: "Server error during admin registration" });
  }
};

// --- Login for Both Users and Admins ---
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    
    // Create a token with user info
    const token = jwt.sign(
      {
        userId: user._id,
        email: user.email,
        name: user.name,
        role: user.isAdmin ? "admin" : "user",
      },
      process.env.JWT_SECRET, // Use the secret from .env file
      { expiresIn: "24h" } // Token expires in 24 hours
    );

    res.status(200).json({
      token,
      email: user.email,
      name: user.name,
      role: user.isAdmin ? "admin" : "user",
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error during login" });
  }
};

module.exports = { registerUser, registerAdminUser, loginUser };