// Path: car-service-backend/models/bookingModel.js

const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    // User Info
    userEmail: { type: String, required: true },
    userName: { type: String, required: true },

    // Service Info
    serviceId: { type: String, required: true },
    serviceName: { type: String, required: true },
    servicePrice: { type: Number, required: true },

    // Booking Details
    carModel: { type: String, required: true },
    preferredDate: { type: Date, required: true },
    comments: { type: String, default: "" },
    
    // Status
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'In Progress', 'Completed', 'Declined'],
      default: "Pending"
    },
  },
  { timestamps: true } // Adds createdAt and updatedAt fields automatically
);

module.exports = mongoose.model("Booking", bookingSchema);