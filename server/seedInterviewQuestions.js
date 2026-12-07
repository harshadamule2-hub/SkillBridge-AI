const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const dotenv = require("dotenv");
const path = require("path");

dotenv.config({
    path: path.join(__dirname, ".env")
});

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const InterviewQuestion = require("./models/InterviewQuestion");

const questions = [{
        question: "What is JavaScript?",
        answer: "JavaScript is a programming language used to create interactive and dynamic web pages. It runs in browsers and also on servers using Node.js.",
        category: "Technical",
        topic: "JavaScript",
        difficulty: "Easy"
    },
    {
        question: "What is the difference between let, const and var?",
        answer: "var is function-scoped, while let and const are block-scoped. let allows reassignment, whereas const does not allow reassignment.",
        category: "Technical",
        topic: "JavaScript",
        difficulty: "Medium"
    },
    {
        question: "What is React?",
        answer: "React is a JavaScript library used to build user interfaces. It uses reusable components to create interactive applications.",
        category: "Technical",
        topic: "React",
        difficulty: "Easy"
    },
    {
        question: "What is Node.js?",
        answer: "Node.js is a JavaScript runtime environment that allows developers to execute JavaScript outside the browser.",
        category: "Technical",
        topic: "Node.js",
        difficulty: "Easy"
    },
    {
        question: "What is MongoDB?",
        answer: "MongoDB is a NoSQL database that stores data in flexible, JSON-like documents called BSON documents.",
        category: "Technical",
        topic: "MongoDB",
        difficulty: "Easy"
    },
    {
        question: "What is an API?",
        answer: "An API is an Application Programming Interface. It allows different software applications to communicate and exchange data.",
        category: "Technical",
        topic: "Backend",
        difficulty: "Easy"
    },
    {
        question: "What is the difference between SQL and NoSQL?",
        answer: "SQL databases store structured data in tables with predefined schemas. NoSQL databases support flexible data models such as documents and key-value pairs.",
        category: "Technical",
        topic: "Database",
        difficulty: "Medium"
    },
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language. It defines the structure and content of web pages.",
        category: "Technical",
        topic: "HTML",
        difficulty: "Easy"
    },
    {
        question: "What is CSS?",
        answer: "CSS stands for Cascading Style Sheets. It is used to style web pages, including colors, layouts, fonts and spacing.",
        category: "Technical",
        topic: "CSS",
        difficulty: "Easy"
    },
    {
        question: "What is Express.js?",
        answer: "Express.js is a web framework for Node.js used to build APIs and web applications.",
        category: "Technical",
        topic: "Node.js",
        difficulty: "Medium"
    },
    {
        question: "Tell me about yourself.",
        answer: "Introduce yourself by mentioning your name, education, technical skills, projects and career goals. Keep your answer clear and relevant to the job.",
        category: "HR",
        topic: "Introduction",
        difficulty: "Easy"
    },
    {
        question: "What are your strengths?",
        answer: "Mention two or three genuine strengths, such as problem-solving, teamwork or adaptability. Support them with a short example.",
        category: "HR",
        topic: "Personal",
        difficulty: "Easy"
    },
    {
        question: "What are your weaknesses?",
        answer: "Mention a genuine area you are improving and explain the steps you are taking to improve it.",
        category: "HR",
        topic: "Personal",
        difficulty: "Easy"
    },
    {
        question: "Why should we hire you?",
        answer: "Explain how your skills, project experience, willingness to learn and enthusiasm can contribute to the company.",
        category: "HR",
        topic: "Career",
        difficulty: "Medium"
    },
    {
        question: "Where do you see yourself in five years?",
        answer: "Explain that you want to grow professionally, improve your technical skills and take on greater responsibilities.",
        category: "HR",
        topic: "Career",
        difficulty: "Medium"
    },
    {
        question: "Why do you want to join our company?",
        answer: "Talk about the company's work, opportunities to learn, and how your interests and skills align with its goals.",
        category: "HR",
        topic: "Career",
        difficulty: "Medium"
    }
];

const seedQuestions = async() => {
    try {
        await connectDB();

        await InterviewQuestion.deleteMany({});

        await InterviewQuestion.insertMany(questions);

        console.log("Interview questions added successfully!");
        console.log(`Total questions: ${questions.length}`);

        await mongoose.connection.close();
        process.exit(0);

    } catch (error) {
        console.error("Seeding Error:", error);
        await mongoose.connection.close();
        process.exit(1);
    }
};

seedQuestions();