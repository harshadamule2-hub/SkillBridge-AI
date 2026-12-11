const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Resume upload directory
const uploadDirectory = path.join(
    __dirname,
    "../uploads/resumes"
);

// Create directory if it does not exist
if (!fs.existsSync(uploadDirectory)) {
    fs.mkdirSync(uploadDirectory, { recursive: true });
}

// Store uploaded files
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDirectory);
    },

    filename: (req, file, cb) => {
        const uniqueName =
            Date.now() +
            "-" +
            require("crypto").randomUUID() +
            ".pdf";

        cb(null, uniqueName);
    }
});

// Validate PDF extension and MIME type
const fileFilter = (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();

    if (
        extension === ".pdf" &&
        file.mimetype === "application/pdf"
    ) {
        cb(null, true);
    } else {
        cb(new Error("Only PDF files are allowed."));
    }
};

// Configure Multer
const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 1
    }
});

// Verify actual PDF signature after upload
const verifyPDF = (req, res, next) => {
    if (!req.file) {
        return next();
    }

    try {
        const fileBuffer = Buffer.alloc(5);

        const fd = fs.openSync(req.file.path, "r");

        try {
            fs.readSync(fd, fileBuffer, 0, 5, 0);
        } finally {
            fs.closeSync(fd);
        }

        const signature = fileBuffer.toString("ascii");

        if (signature !== "%PDF-") {
            fs.unlinkSync(req.file.path);

            return res.status(400).json({
                success: false,
                message: "Invalid PDF file. Please upload a valid PDF."
            });
        }

        next();

    } catch (error) {
        console.error("PDF Validation Error:", error.message);

        if (fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }

        return res.status(400).json({
            success: false,
            message: "Unable to validate the uploaded PDF."
        });
    }
};

module.exports = {
    single: (fieldName) => [
        upload.single(fieldName),
        verifyPDF
    ]
};