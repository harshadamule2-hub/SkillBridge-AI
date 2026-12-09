const dotenv = require("dotenv");
const path = require("path");

dotenv.config({
    path: path.join(__dirname, ".env")
});

const { generateAIResponse } = require("./services/geminiService");

const testGemini = async() => {
    try {
        console.log("Testing Gemini API...");

        const response = await generateAIResponse(
            "Write one short sentence introducing an AI-powered career guidance platform."
        );

        console.log("\nGemini API Connected Successfully!");
        console.log("AI Response:", response);

    } catch (error) {
        console.error("Gemini Test Failed:", error.message);
        process.exitCode = 1;
    }
};

testGemini();