const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const dotenv = require("dotenv");
const path = require("path");

dotenv.config({
    path: path.join(__dirname, ".env")
});

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");
const User = require("./models/User");

const createAdmin = async() => {
    try {
        const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

        if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
            throw new Error("Admin environment variables are missing.");
        }

        if (ADMIN_PASSWORD.length < 8) {
            throw new Error("Admin password must contain at least 8 characters.");
        }

        await connectDB();

        const email = ADMIN_EMAIL.toLowerCase().trim();
        const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);

        let admin = await User.findOne({ email }).select("+password");

        if (admin) {
            admin.name = ADMIN_NAME;
            admin.password = hashedPassword;
            admin.role = "admin";
            await admin.save();

            console.log("Existing account updated to admin successfully!");
        } else {
            await User.create({
                name: ADMIN_NAME,
                email,
                password: hashedPassword,
                role: "admin"
            });

            console.log("Admin account created successfully!");
        }

        console.log("Admin email:", email);
    } catch (error) {
        console.error("Admin Setup Error:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();