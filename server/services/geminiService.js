const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const generateAIResponse = async(prompt) => {
    const maxAttempts = 3;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            const response = await ai.models.generateContent({
                model: "gemini-3.5-flash-lite",
                contents: prompt
            });

            return response.text;

        } catch (error) {
            console.error(
                `Gemini API Error (Attempt ${attempt}):`,
                error.message
            );

            const errorMessage = error.message || "";

            const isTemporaryError =
                errorMessage.includes("503") ||
                errorMessage.includes("UNAVAILABLE") ||
                errorMessage.includes("429") ||
                errorMessage.includes("RESOURCE_EXHAUSTED");

            if (!isTemporaryError || attempt === maxAttempts) {
                throw new Error(
                    "Gemini is temporarily unavailable. Please try again later."
                );
            }

            // Wait before retrying
            await new Promise(resolve =>
                setTimeout(resolve, attempt * 3000)
            );
        }
    }
};

module.exports = { generateAIResponse };