// Path: car-service-backend/routes/serviceRoutes.js

const express = require("express");
const router = express.Router();
const { getAllServices, getServiceById, addService, deleteService } = require('../controllers/serviceController');
const authMiddleware = require('../middleware/authMiddleware');
const verifyAdmin = require('../middleware/verifyAdmin'); // We will fix this middleware next

// GET /api/services/ - Get all services (public)
router.get("/", getAllServices);

// GET /api/services/:id - Get a single service by ID (public)
router.get("/:id", getServiceById);

// POST /api/services/ - Add a new service (Admin Only)
router.post("/", authMiddleware, verifyAdmin, addService);

// DELETE /api/services/:id - Delete a service (Admin Only)
router.delete("/:id", authMiddleware, verifyAdmin, deleteService);

module.exports = router;