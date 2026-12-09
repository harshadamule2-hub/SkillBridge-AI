const User = require("../models/User");
const { generateAIResponse } = require("../services/geminiService");

// Generate AI interview questions
const generateInterviewQuestions = async(req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        const { category, difficulty, topic } = req.body;

        const prompt = `
You are an experienced technical and HR interview coach.

Generate 5 personalized interview questions for a student.

Student Skills: ${user.skills.join(", ") || "Not provided"}
Resume Information: ${(user.resumeText || "Not uploaded").slice(0, 12000)}

Interview Category: ${category || "Technical"}
Difficulty: ${difficulty || "Beginner"}
Topic: ${topic || "General"}

Instructions:
1. Generate exactly 5 relevant questions.
2. Make questions suitable for a college student preparing for placements.
3. Include clear, beginner-friendly sample answers.
4. Keep answers technically accurate and easy to understand.
5. Do not invent experience or qualifications for the student.
6. Number each question from 1 to 5.

Use this format:

Question 1:
Answer:

Question 2:
Answer:

Continue until Question 5.
`;

        const questions = await generateAIResponse(prompt);

        return res.status(200).json({
            success: true,
            message: "AI interview questions generated successfully.",
            questions
        });

    } catch (error) {
        console.error("AI Interview Controller Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message || "Unable to generate interview questions."
        });
    }
};

// Evaluate student's interview answer
const evaluateInterviewAnswer = async(req, res) => {
    try {
        const { question, answer } = req.body;

        if (!question || !answer || !answer.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide both question and answer."
            });
        }

        const prompt = `
You are an experienced placement interview evaluator.

Evaluate the student's answer.

Interview Question:
${question}

Student Answer:
${answer.slice(0, 5000)}

Provide:
1. Score out of 10.
2. What the student did well.
3. What is missing or incorrect.
4. An improved sample answer.
5. Two practical tips to improve.

Be supportive, honest and beginner-friendly.
Do not give a perfect score unless the answer deserves it.
`;

        const feedback = await generateAIResponse(prompt);

        return res.status(200).json({
            success: true,
            message: "Interview answer evaluated successfully.",
            feedback
        });

    } catch (error) {
        console.error("AI Interview Evaluation Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message || "Unable to evaluate interview answer."
        });
    }
};

module.exports = {
    generateInterviewQuestions,
    evaluateInterviewAnswer
};