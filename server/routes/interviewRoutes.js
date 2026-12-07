const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
    getInterviewQuestions,
    getInterviewAnswer
} = require("../controllers/interviewController");

// Get interview questions
router.get("/questions", protect, getInterviewQuestions);

// Get suggested answer
router.get("/questions/:id/answer", protect, getInterviewAnswer);

module.exports = router;