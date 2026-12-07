const InterviewQuestion = require("../models/InterviewQuestion");

// Get interview questions
const getInterviewQuestions = async(req, res) => {
    try {
        const { category, difficulty, topic } = req.query;

        const filter = {};

        if (category) {
            filter.category = category;
        }

        if (difficulty) {
            filter.difficulty = difficulty;
        }

        if (topic) {
            filter.topic = {
                $regex: topic,
                $options: "i"
            };
        }

        const questions = await InterviewQuestion.find(filter)
            .select("-answer")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: questions.length,
            questions
        });

    } catch (error) {
        console.error("Fetch Interview Questions Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch interview questions."
        });
    }
};

// Get suggested answer for a question
const getInterviewAnswer = async(req, res) => {
    try {
        const question = await InterviewQuestion.findById(req.params.id);

        if (!question) {
            return res.status(404).json({
                success: false,
                message: "Interview question not found."
            });
        }

        return res.status(200).json({
            success: true,
            answer: question.answer
        });

    } catch (error) {
        console.error("Fetch Interview Answer Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch the suggested answer."
        });
    }
};

module.exports = {
    getInterviewQuestions,
    getInterviewAnswer
};