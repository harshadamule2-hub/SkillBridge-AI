const mongoose = require("mongoose");

const interviewQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: true,
        trim: true
    },

    answer: {
        type: String,
        required: true
    },

    category: {
        type: String,
        enum: ["Technical", "HR"],
        required: true
    },

    topic: {
        type: String,
        default: ""
    },

    difficulty: {
        type: String,
        enum: ["Easy", "Medium", "Hard"],
        default: "Easy"
    }
}, {
    timestamps: true
});

module.exports = mongoose.model(
    "InterviewQuestion",
    interviewQuestionSchema
);