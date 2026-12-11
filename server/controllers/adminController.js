const User = require("../models/User");
const Job = require("../models/Job");
const Application = require("../models/Application");
const InterviewQuestion = require("../models/InterviewQuestion");
const mongoose = require("mongoose");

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

        const appliedApplications = await Application.countDocuments({
            status: "Applied"
        });

        const rejectedApplications = await Application.countDocuments({
            status: "Rejected"
        });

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
                appliedApplications,
                rejectedApplications,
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


// Get all registered students with search functionality
const getAllStudents = async(req, res) => {
    try {
        const search = (req.query.search || "").trim();

        const filter = {
            role: "student"
        };

        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },
                { college: { $regex: search, $options: "i" } },
                { branch: { $regex: search, $options: "i" } }
            ];
        }

        const students = await User.find(filter)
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


// Get individual student details
const getStudentById = async(req, res) => {
    try {
        const student = await User.findOne({
            _id: req.params.id,
            role: "student"
        }).select("-password -resumeText");

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found."
            });
        }

        return res.status(200).json({
            success: true,
            student
        });

    } catch (error) {
        console.error("Fetch Student Details Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch student details."
        });
    }
};


// Delete a student account
const deleteStudent = async(req, res) => {
    try {
        const student = await User.findOneAndDelete({
            _id: req.params.id,
            role: "student"
        });

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Student account deleted successfully."
        });

    } catch (error) {
        console.error("Delete Student Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete student account."
        });
    }
};


// Get all student applications
const getAllApplications = async(req, res) => {
    try {
        const applications = await Application.find()
            .populate("student", "name email college branch")
            .sort({ applicationDate: -1 });

        return res.status(200).json({
            success: true,
            count: applications.length,
            applications
        });

    } catch (error) {
        console.error("Fetch Applications Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch applications."
        });
    }
};


// Update application status
const updateApplicationStatus = async(req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            "Applied",
            "Shortlisted",
            "Interview",
            "Selected",
            "Rejected"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid application status."
            });
        }

        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid application ID."
            });
        }

        const application = await Application.findByIdAndUpdate(
            req.params.id, { status }, { new: true, runValidators: true }
        ).populate("student", "name email college branch");

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Application status updated successfully.",
            application
        });

    } catch (error) {
        console.error("Update Application Status Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update application status."
        });
    }
};


// Export admin controller functions
module.exports = {
    getAdminStats,
    getAllStudents,
    getStudentById,
    deleteStudent,
    getAllApplications,
    updateApplicationStatus
};