const express = require("express");
const router = express.Router();

const {
    protect,
    authorizeRoles
} = require("../middleware/authMiddleware");

const {
    getCourses,
    addCourse,
    updateCourse,
    deleteCourse
} = require("../controllers/courseController");

// Logged-in students and admins can view courses
router.get("/", protect, getCourses);

// Only admins can manage courses
router.post("/", protect, authorizeRoles("admin"), addCourse);

router.put("/:id", protect, authorizeRoles("admin"), updateCourse);

router.delete("/:id", protect, authorizeRoles("admin"), deleteCourse);

module.exports = router;