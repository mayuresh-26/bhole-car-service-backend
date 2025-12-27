// Path: car-service-backend/controllers/bookingController.js

const Booking = require("../models/bookingModel");

// --- Create a new booking ---
const createBooking = async (req, res) => {
  try {
    const {
      userName,
      serviceId,
      serviceName,
      servicePrice,
      carModel,
      preferredDate,
      comments
    } = req.body;
    
    // req.user is added by the authMiddleware
    const userEmail = req.user.email;

    const newBooking = new Booking({
      userEmail,
      userName,
      serviceId,
      serviceName,
      servicePrice,
      carModel,
      preferredDate,
      comments,
      status: "Pending", // Default status
    });

    await newBooking.save();
    res.status(201).json({ message: "Booking successful!", booking: newBooking });
  } catch (err) {
    res.status(500).json({ message: "Failed to create booking", error: err.message });
  }
};

// --- Get bookings (Admin gets all, user gets their own) ---
const getBookings = async (req, res) => {
  try {
    let bookings;
    // Check the role from the token
    if (req.user.role === "admin") {
      // If admin, fetch all bookings and sort by newest
      bookings = await Booking.find().sort({ createdAt: -1 });
    } else {
      // If regular user, fetch only their bookings
      bookings = await Booking.find({ userEmail: req.user.email }).sort({ createdAt: -1 });
    }
    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch bookings", error: err.message });
  }
};

// --- Update booking status (Admin only) ---
const updateBookingStatus = async (req, res) => {
  // Authorization check
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admins only." });
  }

  const { id } = req.params;
  const { status } = req.body;

  // Validate the status
  const allowedStatuses = ['Pending', 'Approved', 'In Progress', 'Completed', 'Declined'];
  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ message: "Invalid status value." });
  }

  try {
    const updatedBooking = await Booking.findByIdAndUpdate(
      id,
      { status },
      { new: true } // Return the updated document
    );

    if (!updatedBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json({ message: "Status updated successfully", booking: updatedBooking });
  } catch (error) {
    res.status(500).json({ message: "Error updating booking status", error: error.message });
  }
};

// --- Delete a booking (Admin only) ---
const deleteBooking = async (req, res) => {
  // Authorization check
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admins only." });
  }

  try {
    const deletedBooking = await Booking.findByIdAndDelete(req.params.id);
    if (!deletedBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    res.status(200).json({ message: "Booking deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete booking", error: err.message });
  }
};

// THIS IS THE CRITICAL FIX that was missing before
module.exports = {
  createBooking,
  getBookings,
  updateBookingStatus,
  deleteBooking,
};