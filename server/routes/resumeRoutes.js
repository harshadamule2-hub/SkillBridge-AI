const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
    uploadResume,
    getResumeAnalysis,
    downloadResume
} = require("../controllers/resumeController");

// Upload resume
router.post(
    "/upload",
    protect,
    upload.single("resume"),
    uploadResume
);

// Get resume analysis
router.get(
    "/analysis",
    protect,
    getResumeAnalysis
);

// Download logged-in user's resume
router.get(
    "/download",
    protect,
    downloadResume
);

module.exports = router;