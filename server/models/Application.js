const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    jobTitle: {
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
        default: ""
    },

    applicationDate: {
        type: Date,
        default: Date.now
    },

    status: {
        type: String,
        enum: [
            "Applied",
            "Shortlisted",
            "Interview",
            "Selected",
            "Rejected"
        ],
        default: "Applied"
    },

    notes: {
        type: String,
        default: ""
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Application", applicationSchema);