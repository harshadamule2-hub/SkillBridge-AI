const Course = require("../models/Course");

// Get all courses
const getCourses = async(req, res) => {
    try {
        const courses = await Course.find().sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: courses.length,
            courses
        });

    } catch (error) {
        console.error("Get Courses Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch courses."
        });
    }
};

// Admin: Add a course
const addCourse = async(req, res) => {
    try {
        const {
            title,
            technology,
            difficulty,
            duration,
            description,
            skills,
            resourceUrl
        } = req.body;

        if (!title || !technology || !description) {
            return res.status(400).json({
                success: false,
                message: "Title, technology and description are required."
            });
        }

        const course = await Course.create({
            title,
            technology,
            difficulty,
            duration,
            description,
            skills: Array.isArray(skills) ? skills : [],
            resourceUrl
        });

        return res.status(201).json({
            success: true,
            message: "Course added successfully.",
            course
        });

    } catch (error) {
        console.error("Add Course Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to add course."
        });
    }
};

// Admin: Update a course
const updateCourse = async(req, res) => {
    try {
        const {
            title,
            technology,
            difficulty,
            duration,
            description,
            skills,
            resourceUrl
        } = req.body;

        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found."
            });
        }

        if (title !== undefined) course.title = title;
        if (technology !== undefined) course.technology = technology;
        if (difficulty !== undefined) course.difficulty = difficulty;
        if (duration !== undefined) course.duration = duration;
        if (description !== undefined) course.description = description;
        if (skills !== undefined) {
            if (!Array.isArray(skills)) {
                return res.status(400).json({
                    success: false,
                    message: "Skills must be an array."
                });
            }

            course.skills = skills;
        }
        if (resourceUrl !== undefined) course.resourceUrl = resourceUrl;

        await course.save();

        return res.status(200).json({
            success: true,
            message: "Course updated successfully.",
            course
        });

    } catch (error) {
        console.error("Update Course Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update course."
        });
    }
};

// Admin: Delete a course
const deleteCourse = async(req, res) => {
    try {
        const course = await Course.findByIdAndDelete(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Course deleted successfully."
        });

    } catch (error) {
        console.error("Delete Course Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete course."
        });
    }
};

module.exports = {
    getCourses,
    addCourse,
    updateCourse,
    deleteCourse
};