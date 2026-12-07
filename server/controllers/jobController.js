const Job = require("../models/Job");

// Fetch all available jobs
const getJobs = async(req, res) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: jobs.length,
            jobs
        });
    } catch (error) {
        console.error("Fetch Jobs Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch jobs."
        });
    }
};

// Fetch personalized job recommendations
const getRecommendedJobs = async(req, res) => {
    try {
        const userSkills = (req.user.skills || []).map(skill =>
            skill.toLowerCase().trim()
        );

        const jobs = await Job.find();

        const recommendations = jobs.map(job => {
            const requiredSkills = job.requiredSkills || [];

            const matchedSkills = requiredSkills.filter(skill =>
                userSkills.includes(skill.toLowerCase().trim())
            );

            const missingSkills = requiredSkills.filter(skill =>
                !userSkills.includes(skill.toLowerCase().trim())
            );

            const matchPercentage = requiredSkills.length ?
                Math.round(
                    (matchedSkills.length / requiredSkills.length) * 100
                ) :
                0;

            return {
                _id: job._id,
                title: job.title,
                company: job.company,
                location: job.location,
                description: job.description,
                requiredSkills,
                matchedSkills,
                missingSkills,
                matchPercentage
            };
        });

        recommendations.sort(
            (a, b) => b.matchPercentage - a.matchPercentage
        );

        return res.status(200).json({
            success: true,
            count: recommendations.length,
            recommendations
        });

    } catch (error) {
        console.error("Job Recommendation Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to generate job recommendations."
        });
    }
};

// Admin: Add a new job
const addJob = async(req, res) => {
    try {
        const {
            title,
            company,
            location,
            description,
            requiredSkills
        } = req.body;

        if (!title ||
            !company ||
            !Array.isArray(requiredSkills) ||
            requiredSkills.length === 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Title, company and required skills are required."
            });
        }

        const job = await Job.create({
            title,
            company,
            location,
            description,
            requiredSkills
        });

        return res.status(201).json({
            success: true,
            message: "Job added successfully.",
            job
        });
    } catch (error) {
        console.error("Add Job Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to add job."
        });
    }
};

// Admin: Update an existing job
const updateJob = async(req, res) => {
    try {
        const {
            title,
            company,
            location,
            description,
            requiredSkills
        } = req.body;

        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found."
            });
        }

        if (title !== undefined) job.title = title;
        if (company !== undefined) job.company = company;
        if (location !== undefined) job.location = location;
        if (description !== undefined) job.description = description;
        if (requiredSkills !== undefined) {
            if (!Array.isArray(requiredSkills) || requiredSkills.length === 0) {
                return res.status(400).json({
                    success: false,
                    message: "Required skills must contain at least one skill."
                });
            }

            job.requiredSkills = requiredSkills;
        }

        await job.save();

        return res.status(200).json({
            success: true,
            message: "Job updated successfully.",
            job
        });
    } catch (error) {
        console.error("Update Job Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update job."
        });
    }
};

// Admin: Delete a job
const deleteJob = async(req, res) => {
    try {
        const job = await Job.findByIdAndDelete(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Job deleted successfully."
        });
    } catch (error) {
        console.error("Delete Job Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete job."
        });
    }
};

module.exports = {
    getJobs,
    getRecommendedJobs,
    addJob,
    updateJob,
    deleteJob
};