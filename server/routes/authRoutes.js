const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    getMe
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

// Register student
router.post("/register", registerUser);

// Login student
router.post("/login", loginUser);

// Get logged-in user
router.get("/me", protect, getMe);

module.exports = router;