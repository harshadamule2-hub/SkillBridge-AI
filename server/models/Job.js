const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    company: {
        type: String,
        required: true,
        trim: true
    },
    location: {
        type: String,
        default: "India"
    },
    description: {
        type: String,
        default: ""
    },
    requiredSkills: {
        type: [String],
        default: []
    },
    experience: {
        type: String,
        default: "Fresher"
    },
    jobType: {
        type: String,
        default: "Full-time"
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Job", jobSchema);