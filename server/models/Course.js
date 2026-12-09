const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },

    technology: {
        type: String,
        required: true,
        trim: true
    },

    difficulty: {
        type: String,
        enum: ["Beginner", "Intermediate", "Advanced"],
        default: "Beginner"
    },

    duration: {
        type: String,
        default: ""
    },

    description: {
        type: String,
        required: true
    },

    skills: {
        type: [String],
        default: []
    },

    resourceUrl: {
        type: String,
        default: ""
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Course", courseSchema);