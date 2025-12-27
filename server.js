// Path: car-service-backend/server.js

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const User = require('./models/userModel'); // We need the User model here
const bcrypt = require('bcryptjs'); // We need bcryptjs here

// --- Import Routes ---
const authRoutes = require('./routes/authRoutes');
const serviceRoutes = require("./routes/serviceRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware ---
app.use(cors());
app.use(express.json());

// --- API Routes ---
app.use('/api/auth', authRoutes);
app.use("/api/services", serviceRoutes); // Renamed for consistency
app.use("/api/bookings", bookingRoutes);
app.use("/api/users", userRoutes);

// --- MongoDB Connection ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully.");
    
    // Start the server
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
      // After connecting, we run the function to create a default admin
      createDefaultAdmin(); 
    });
  })
  .catch((err) => console.log("MongoDB Connection Error:", err));


// --- Function to Create a Default Admin User ---
const createDefaultAdmin = async () => {
  try {
    const adminEmail = "admin@bhole.com";
    const adminExists = await User.findOne({ email: adminEmail });

    if (!adminExists) {
      const hashedPassword = await bcrypt.hash("admin123", 12);
      const admin = new User({
        name: "Admin User",
        email: adminEmail,
        password: hashedPassword,
        isAdmin: true,
      });
      await admin.save();
      console.log("Default admin user created successfully!");
      console.log(`Email: ${adminEmail}`);
      console.log("Password: admin123");
    } else {
      console.log("Admin user already exists.");
    }
  } catch (error) {
    console.error("Error creating default admin user:", error);
  }
};