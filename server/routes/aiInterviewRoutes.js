const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
    generateInterviewQuestions,
    evaluateInterviewAnswer
} = require("../controllers/aiInterviewController");

// Generate AI interview questions
router.post(
    "/generate",
    protect,
    generateInterviewQuestions
);

// Evaluate student's interview answer
router.post(
    "/evaluate",
    protect,
    evaluateInterviewAnswer
);

module.exports = router;