const express = require("express");
const cors = require("cors");
const mongoose = require ("mongoose");
const User = require("./models/User");
const bcrypt = require("bcrypt");
const Appointment = require("./models/Appointment");

const app = express();

app.use(cors());
app.use(express.json());
mongoose.connect("mongodb://localhost:27017/mentalHealthHub")
    .then(() => console.log("MongoDB connected"))
    .catch((error) => console.log("MongoDB connection error:", error));

app.get("/", (req, res) => {
    res.send("Virtual Mental Health & Counseling Support Hub Backend is Running");
});
app.post("/api/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

const newUser = new User({
    name,
    email,
    password: hashedPassword
});
        await newUser.save();

        res.json({ message: "User registered successfully" });

    } catch (error) {
        res.status(500).json({ message: "Registration failed" });
    }
});

app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid password"
            });
        }

        res.json({
            message: "Login successful",
            user: {
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Login failed"
        });
    }
});
app.post("/api/appointments", async (req, res) => {
    try {
        const { counselor, date, time } = req.body;

        const newAppointment = new Appointment({
            counselor,
            date,
            time
        });

        await newAppointment.save();

        res.json({
            message: "Appointment booked successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Appointment booking failed"
        });
    }
});
app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});