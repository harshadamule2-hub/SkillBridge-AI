const fs = require("fs");
const path = require("path");
const pdfParse = require("pdf-parse");

const User = require("../models/User");
const { analyzeResumeText } = require("./atsController");

// Upload and analyze resume
const uploadResume = async(req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select a PDF resume."
            });
        }

        const filePath = path.resolve(req.file.path);
        const pdfBuffer = fs.readFileSync(filePath);

        const pdfData = await pdfParse(pdfBuffer);
        const extractedText = pdfData.text.trim();

        if (!extractedText) {
            return res.status(400).json({
                success: false,
                message: "Could not extract text from this PDF. Please upload a text-based PDF."
            });
        }

        const analysis = analyzeResumeText(extractedText);

        const resumePath = `/uploads/resumes/${req.file.filename}`;

        const user = await User.findByIdAndUpdate(
            req.user._id, {
                resume: resumePath,
                resumeText: extractedText,
                atsScore: analysis.score,
                resumeAnalysis: analysis
            }, {
                new: true
            }
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Student account not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Resume uploaded and analyzed successfully!",
            resume: user.resume,
            atsScore: analysis.score,
            analysis: analysis
        });

    } catch (error) {
        console.error("Resume Analysis Error:", error);

        return res.status(500).json({
            success: false,
            message: "Resume analysis failed. Please try again."
        });
    }
};

// Get saved resume analysis
const getResumeAnalysis = async(req, res) => {
    try {
        const user = await User.findById(req.user._id).select(
            "resume atsScore resumeAnalysis"
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Student account not found."
            });
        }

        if (!user.resume || user.atsScore === null) {
            return res.status(404).json({
                success: false,
                message: "Please upload your resume first."
            });
        }

        return res.status(200).json({
            success: true,
            resume: user.resume,
            atsScore: user.atsScore,
            analysis: user.resumeAnalysis
        });

    } catch (error) {
        console.error("Get Resume Analysis Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch resume analysis."
        });
    }
};

// Download only the logged-in user's resume
const downloadResume = async(req, res) => {
    try {
        const user = await User.findById(req.user._id)
            .select("resume");

        if (!user || !user.resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found."
            });
        }

        const filename = path.basename(user.resume);

        const filePath = path.join(
            __dirname,
            "../uploads/resumes",
            filename
        );

        if (!fs.existsSync(filePath)) {
            return res.status(404).json({
                success: false,
                message: "Resume file not found."
            });
        }

        return res.download(filePath, filename);

    } catch (error) {
        console.error("Resume Download Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to download resume."
        });
    }
};

module.exports = {
    uploadResume,
    getResumeAnalysis,
    downloadResume
};