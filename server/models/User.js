const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    role: {
        type: String,
        enum: ["student", "admin"],
        default: "student"
    },
    phone: {
        type: String,
        default: ""
    },
    education: {
        type: String,
        default: ""
    },
    college: {
        type: String,
        default: ""
    },
    branch: {
        type: String,
        default: "CSE"
    },
    graduationYear: {
        type: Number,
        default: null
    },
    skills: {
        type: [String],
        default: []
    },
    resume: {
        type: String,
        default: ""
    },
    resumeText: {
        type: String,
        default: ""
    },
    atsScore: {
        type: Number,
        default: null
    },
    resumeAnalysis: {
        type: mongoose.Schema.Types.Mixed,
        default: null
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("User", userSchema);