const Application = require("../models/Application");

// Add a new job application
const addApplication = async(req, res) => {
    try {
        const { jobTitle, company, location, applicationDate, notes } = req.body;

        if (!jobTitle || !company) {
            return res.status(400).json({
                success: false,
                message: "Job title and company are required."
            });
        }

        const application = await Application.create({
            student: req.user._id,
            jobTitle,
            company,
            location,
            applicationDate,
            notes
        });

        return res.status(201).json({
            success: true,
            message: "Job application added successfully.",
            application
        });
    } catch (error) {
        console.error("Add Application Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to add job application."
        });
    }
};

// Get logged-in student's applications
const getApplications = async(req, res) => {
    try {
        const applications = await Application.find({
            student: req.user._id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: applications.length,
            applications
        });
    } catch (error) {
        console.error("Get Applications Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch applications."
        });
    }
};

// Update application status and details
const updateApplication = async(req, res) => {
    try {
        const { status, jobTitle, company, location, applicationDate, notes } = req.body;

        const application = await Application.findOne({
            _id: req.params.id,
            student: req.user._id
        });

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found."
            });
        }

        if (status !== undefined) application.status = status;
        if (jobTitle !== undefined) application.jobTitle = jobTitle;
        if (company !== undefined) application.company = company;
        if (location !== undefined) application.location = location;
        if (applicationDate !== undefined) application.applicationDate = applicationDate;
        if (notes !== undefined) application.notes = notes;

        await application.save();

        return res.status(200).json({
            success: true,
            message: "Application updated successfully.",
            application
        });
    } catch (error) {
        console.error("Update Application Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update application."
        });
    }
};

// Delete an application
const deleteApplication = async(req, res) => {
    try {
        const application = await Application.findOneAndDelete({
            _id: req.params.id,
            student: req.user._id
        });

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Application deleted successfully."
        });
    } catch (error) {
        console.error("Delete Application Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete application."
        });
    }
};

module.exports = {
    addApplication,
    getApplications,
    updateApplication,
    deleteApplication
};