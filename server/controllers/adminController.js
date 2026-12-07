const User = require("../models/User");
const Job = require("../models/Job");
const Application = require("../models/Application");
const InterviewQuestion = require("../models/InterviewQuestion");

// Get admin dashboard statistics
const getAdminStats = async(req, res) => {
    try {
        const totalStudents = await User.countDocuments({
            role: "student"
        });

        const totalAdmins = await User.countDocuments({
            role: "admin"
        });

        const totalJobs = await Job.countDocuments();

        const totalApplications = await Application.countDocuments();

        const totalInterviewQuestions =
            await InterviewQuestion.countDocuments();

        const selectedStudents = await Application.countDocuments({
            status: "Selected"
        });

        const shortlistedStudents = await Application.countDocuments({
            status: "Shortlisted"
        });

        const interviewApplications = await Application.countDocuments({
            status: "Interview"
        });

        return res.status(200).json({
            success: true,
            stats: {
                totalStudents,
                totalAdmins,
                totalJobs,
                totalApplications,
                totalInterviewQuestions,
                selectedStudents,
                shortlistedStudents,
                interviewApplications
            }
        });

    } catch (error) {
        console.error("Admin Dashboard Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch admin dashboard statistics."
        });
    }
};

// Get all registered students
const getAllStudents = async(req, res) => {
    try {
        const students = await User.find({
                role: "student"
            })
            .select("-password -resumeText")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: students.length,
            students
        });

    } catch (error) {
        console.error("Fetch Students Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch students."
        });
    }
};

module.exports = {
    getAdminStats,
    getAllStudents
};