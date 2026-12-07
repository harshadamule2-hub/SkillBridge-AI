const express = require("express");
const router = express.Router();

const {
    protect,
    authorizeRoles
} = require("../middleware/authMiddleware");

const {
    getJobs,
    getRecommendedJobs,
    addJob,
    updateJob,
    deleteJob
} = require("../controllers/jobController");

// Student and admin: View jobs
router.get("/", protect, getJobs);

// Student and admin: View job recommendations
router.get("/recommendations", protect, getRecommendedJobs);

// Admin only: Add a job
router.post("/", protect, authorizeRoles("admin"), addJob);

// Admin only: Update a job
router.put("/:id", protect, authorizeRoles("admin"), updateJob);

// Admin only: Delete a job
router.delete("/:id", protect, authorizeRoles("admin"), deleteJob);

module.exports = router;