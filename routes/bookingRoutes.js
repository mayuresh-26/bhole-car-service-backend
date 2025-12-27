// Path: car-service-backend/routes/bookingRoutes.js

const express = require("express");
const router = express.Router();
const {
  createBooking,
  getBookings,
  updateBookingStatus,
  deleteBooking,
} = require("../controllers/bookingController");
const authMiddleware = require("../middleware/authMiddleware");

// POST /api/bookings/ - Create a booking (logged-in user)
router.post("/", authMiddleware, createBooking);

// GET /api/bookings/ - Get bookings (admin gets all, user gets their own)
router.get("/", authMiddleware, getBookings);

// PUT /api/bookings/status/:id - Update booking status (admin only)
router.put("/status/:id", authMiddleware, updateBookingStatus);

// DELETE /api/bookings/:id - Delete a booking (admin only)
router.delete("/:id", authMiddleware, deleteBooking);

module.exports = router;