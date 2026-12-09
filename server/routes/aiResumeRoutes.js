const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { improveResume } = require("../controllers/aiResumeController");

router.post("/improve", protect, improveResume);

module.exports = router;