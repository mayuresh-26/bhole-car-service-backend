// Path: car-service-backend/controllers/serviceController.js

const Service = require("../models/serviceModel");

// Get all services from the database
const getAllServices = async (req, res) => {
    try {
        const services = await Service.find();
        res.status(200).json(services);
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch services", error: err.message });
    }
};

// Get a single service by its ID
const getServiceById = async (req, res) => {
    try {
        const service = await Service.findById(req.params.id);
        if (!service) {
            return res.status(404).json({ message: "Service not found" });
        }
        res.status(200).json(service);
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch service", error: err.message });
    }
};

// Add a new service (for admin use)
const addService = async (req, res) => {
    const { name, description, price, imageUrl } = req.body;

    if (!name || !description || !price || !imageUrl) {
        return res.status(400).json({ message: "Please provide all fields: name, description, price, and imageUrl" });
    }

    try {
        const newService = new Service({ name, description, price, imageUrl });
        await newService.save();
        res.status(201).json({ message: "Service added successfully", service: newService });
    } catch (err) {
        res.status(500).json({ message: "Failed to add service", error: err.message });
    }
};

// Delete a service (for admin use)
const deleteService = async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }
    res.status(200).json({ message: "Service deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete service", error: err.message });
  }
};


module.exports = { getAllServices, getServiceById, addService, deleteService };