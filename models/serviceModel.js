// Path: car-service-backend/models/serviceModel.js

const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  imageUrl: { type: String, required: true } // For showing images on the frontend
});

module.exports = mongoose.model("Service", serviceSchema);