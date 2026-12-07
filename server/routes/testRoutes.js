const express = require("express");
const router = express.Router();

const User = require("../models/User");

// Backend test
router.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "SkillBridge AI API is working!"
    });
});

// Database test
router.get("/database", async(req, res) => {
    try {
        const totalStudents = await User.countDocuments({
            role: "student"
        });

        res.status(200).json({
            success: true,
            message: "MongoDB connected successfully!",
            totalStudents
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;