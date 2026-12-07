const Job = require("../models/Job");
const User = require("../models/User");

const analyzeSkills = async(req, res) => {
    try {
        const { jobId } = req.body;

        if (!jobId) {
            return res.status(400).json({
                success: false,
                message: "Please select a job role."
            });
        }

        const job = await Job.findById(jobId);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found."
            });
        }

        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Student account not found."
            });
        }

        const studentSkills = user.skills.map((skill) =>
            skill.trim().toLowerCase()
        );

        const requiredSkills = job.requiredSkills.map((skill) =>
            skill.trim().toLowerCase()
        );

        const matchedSkills = requiredSkills.filter((skill) =>
            studentSkills.includes(skill)
        );

        const missingSkills = requiredSkills.filter((skill) =>
            !studentSkills.includes(skill)
        );

        const totalSkills = requiredSkills.length;

        const matchPercentage =
            totalSkills === 0 ?
            0 :
            Math.round((matchedSkills.length / totalSkills) * 100);

        return res.status(200).json({
            success: true,
            jobTitle: job.title,
            company: job.company,
            matchPercentage,
            totalRequiredSkills: totalSkills,
            matchedSkills,
            missingSkills,
            message: missingSkills.length === 0 ?
                "You have all the listed required skills!" :
                "Improve your missing skills to become more job-ready."
        });

    } catch (error) {
        console.error("Skill Analysis Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to analyze skills."
        });
    }
};

module.exports = { analyzeSkills };