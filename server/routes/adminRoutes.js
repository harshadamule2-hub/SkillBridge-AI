const express = require("express");
const router = express.Router();

const {
    protect,
    authorizeRoles
} = require("../middleware/authMiddleware");

const {
    getAdminStats,
    getAllStudents,
    getStudentById,
    deleteStudent,
    getAllApplications,
    updateApplicationStatus
} = require("../controllers/adminController");
// All routes require admin authentication
router.use(protect, authorizeRoles("admin"));

// Admin dashboard statistics
router.get("/stats", getAdminStats);

// Get all registered students
router.get("/students", getAllStudents);
router.get("/students/:id", getStudentById);
router.delete("/students/:id", deleteStudent);
router.get("/applications", getAllApplications);
router.put("/applications/:id/status", updateApplicationStatus);

module.exports = router;