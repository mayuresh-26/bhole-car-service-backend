// Path: car-service-backend/middleware/verifyAdmin.js

const verifyAdmin = (req, res, next) => {
  // We check the 'role' that the authMiddleware has already given us.
  // No need for an extra database call!
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: "Access Denied. Admin permissions required." });
  }
};

module.exports = verifyAdmin;