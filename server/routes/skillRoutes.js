const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { analyzeSkills } = require("../controllers/skillController");

router.post("/analyze", protect, analyzeSkills);

module.exports = router;