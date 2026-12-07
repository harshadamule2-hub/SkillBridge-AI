const User = require("../models/User");

// Get student profile
const getProfile = async(req, res) => {
    try {
        const user = await User.findById(req.user._id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Student profile not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Student profile fetched successfully.",
            user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update student profile
const updateProfile = async(req, res) => {
    try {
        const { name, phone, education, college, branch, graduationYear, skills } = req.body;

        const updatedUser = await User.findByIdAndUpdate(
            req.user._id, {
                name,
                phone,
                education,
                college,
                branch,
                graduationYear,
                skills
            }, {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "Student profile not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile updated successfully.",
            user: updatedUser
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getProfile,
    updateProfile
};