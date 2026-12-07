const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
    addApplication,
    getApplications,
    updateApplication,
    deleteApplication
} = require("../controllers/applicationController");

// Add a new application
router.post("/", protect, addApplication);

// Get all applications
router.get("/", protect, getApplications);

// Update an application
router.put("/:id", protect, updateApplication);

// Delete an application
router.delete("/:id", protect, deleteApplication);

module.exports = router;