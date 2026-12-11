const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const dotenv = require("dotenv");
const path = require("path");
const mongoose = require("mongoose");

dotenv.config({
    path: path.join(__dirname, ".env")
});

const connectDB = require("./config/db");
const Job = require("./models/Job");

const jobs = [{
        title: "Frontend Developer",
        company: "SkillBridge Careers",
        location: "Pune",
        description: "Build responsive and interactive web applications.",
        requiredSkills: ["HTML", "CSS", "JavaScript", "React", "Git"],
        experience: "Fresher",
        jobType: "Full-time"
    },
    {
        title: "Backend Developer",
        company: "SkillBridge Careers",
        location: "Mumbai",
        description: "Develop server-side applications and APIs.",
        requiredSkills: ["Node.js", "Express.js", "MongoDB", "JavaScript", "REST API"],
        experience: "Fresher",
        jobType: "Full-time"
    },
    {
        title: "Full Stack Developer",
        company: "SkillBridge Careers",
        location: "Bangalore",
        description: "Work on frontend and backend development.",
        requiredSkills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"],
        experience: "Fresher",
        jobType: "Full-time"
    },
    {
        title: "Python Developer",
        company: "SkillBridge Careers",
        location: "Hyderabad",
        description: "Develop applications using Python.",
        requiredSkills: ["Python", "SQL", "Django", "REST API", "Git"],
        experience: "Fresher",
        jobType: "Full-time"
    },
    {
        title: "Data Analyst",
        company: "SkillBridge Careers",
        location: "Pune",
        description: "Analyze data and create useful reports.",
        requiredSkills: ["Python", "SQL", "Excel", "Power BI", "Statistics"],
        experience: "Fresher",
        jobType: "Full-time"
    }
];

const seedJobs = async() => {
    try {
        await connectDB();

        for (const job of jobs) {
            await Job.updateOne({
                title: job.title,
                company: job.company
            }, {
                $set: job
            }, {
                upsert: true
            });
        }

        console.log("Sample jobs updated successfully!");

    } catch (error) {
        console.error("Error updating jobs:", error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};

seedJobs();