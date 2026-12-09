const User = require("../models/User");
const { generateAIResponse } = require("../services/geminiService");

// Generate AI-powered resume improvement suggestions
const improveResume = async(req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user || !user.resumeText) {
            return res.status(400).json({
                success: false,
                message: "Please upload your resume before requesting AI improvements."
            });
        }

        const prompt = `
You are an expert resume reviewer and career guidance assistant.

Analyze the following student's resume and provide useful, honest suggestions.

RESUME:
${user.resumeText}

Provide your response using these headings:

1. Professional Summary
Write an improved professional summary based only on information present in the resume.

2. Missing Skills and Keywords
Suggest relevant technical skills and keywords that could improve the resume. Do not claim the student has skills that are not mentioned.

3. Project Description Improvements
Suggest stronger, professional descriptions for the projects already mentioned. Do not invent achievements or statistics.

4. Resume Strengths
Identify the strongest parts of the resume.

5. Improvement Suggestions
Give at least five practical suggestions to improve the resume.

Keep the response beginner-friendly, professional and easy to understand.
Do not invent qualifications, experience or personal details.
`;

        const aiSuggestions = await generateAIResponse(prompt);

        return res.status(200).json({
            success: true,
            message: "AI resume suggestions generated successfully.",
            suggestions: aiSuggestions
        });

    } catch (error) {
        console.error("AI Resume Controller Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to generate AI resume suggestions."
        });
    }
};

module.exports = { improveResume };