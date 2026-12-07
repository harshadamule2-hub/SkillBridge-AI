const express = require("express");
const router = express.Router();

const {
    protect,
    authorizeRoles
} = require("../middleware/authMiddleware");

const {
    getAdminStats,
    getAllStudents
} = require("../controllers/adminController");

// All routes require admin authentication
router.use(protect, authorizeRoles("admin"));

// Admin dashboard statistics
router.get("/stats", getAdminStats);

// Get all registered students
router.get("/students", getAllStudents);

module.exports = router;