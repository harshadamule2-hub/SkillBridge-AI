const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const dotenv = require("dotenv");
const path = require("path");

dotenv.config({
    path: path.join(__dirname, ".env")
});

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Course = require("./models/Course");

const courses = [{
        title: "HTML & CSS Fundamentals",
        technology: "HTML/CSS",
        difficulty: "Beginner",
        duration: "4 weeks",
        description: "Learn the basics of HTML and CSS to create and style responsive web pages.",
        skills: ["HTML", "CSS", "Responsive Design"],
        resourceUrl: "https://developer.mozilla.org/en-US/docs/Learn_web_development"
    },
    {
        title: "JavaScript for Beginners",
        technology: "JavaScript",
        difficulty: "Beginner",
        duration: "6 weeks",
        description: "Understand JavaScript fundamentals, variables, functions, arrays and DOM manipulation.",
        skills: ["JavaScript", "Functions", "DOM"],
        resourceUrl: "https://javascript.info/"
    },
    {
        title: "React.js Complete Guide",
        technology: "React.js",
        difficulty: "Intermediate",
        duration: "8 weeks",
        description: "Learn React components, props, state, hooks and frontend application development.",
        skills: ["React.js", "Hooks", "Components"],
        resourceUrl: "https://react.dev/learn"
    },
    {
        title: "Node.js and Express.js",
        technology: "Node.js",
        difficulty: "Intermediate",
        duration: "6 weeks",
        description: "Learn server-side JavaScript, REST APIs and backend development using Express.",
        skills: ["Node.js", "Express.js", "REST API"],
        resourceUrl: "https://nodejs.org/en/learn"
    },
    {
        title: "MongoDB Database Basics",
        technology: "MongoDB",
        difficulty: "Beginner",
        duration: "4 weeks",
        description: "Understand NoSQL databases, collections, documents and CRUD operations.",
        skills: ["MongoDB", "NoSQL", "CRUD"],
        resourceUrl: "https://www.mongodb.com/docs/"
    },
    {
        title: "Python Programming",
        technology: "Python",
        difficulty: "Beginner",
        duration: "6 weeks",
        description: "Learn Python syntax, variables, loops, functions and basic programming concepts.",
        skills: ["Python", "Loops", "Functions"],
        resourceUrl: "https://docs.python.org/3/tutorial/"
    },
    {
        title: "Data Structures and Algorithms",
        technology: "DSA",
        difficulty: "Intermediate",
        duration: "10 weeks",
        description: "Practice arrays, linked lists, stacks, queues, searching, sorting and problem solving.",
        skills: ["Arrays", "Linked Lists", "Sorting", "Searching"],
        resourceUrl: "https://visualgo.net/en"
    },
    {
        title: "SQL and Database Management",
        technology: "SQL",
        difficulty: "Beginner",
        duration: "5 weeks",
        description: "Learn SQL queries, filtering, joins and relational database management.",
        skills: ["SQL", "Joins", "Database"],
        resourceUrl: "https://sqlbolt.com/"
    }
];

const seedCourses = async() => {
    try {
        await connectDB();

        for (const course of courses) {
            await Course.findOneAndUpdate({ title: course.title }, { $set: course }, {
                upsert: true,
                new: true,
                runValidators: true,
                setDefaultsOnInsert: true
            });
        }

        console.log("Courses added successfully!");
        console.log("Total sample courses:", courses.length);

    } catch (error) {
        console.error("Course Seeding Error:", error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};

seedCourses();