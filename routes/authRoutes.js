const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

// Register
router.post("/register", async (req, res) => {
    const { name, email, password } = req.body;

    try {
        const user = await User.create({ name, email, password });
        res.json({ message: "User Registered", user });
    } catch (err) {
        res.status(400).json({ message: "User already exists" });
    }
});

// Login
router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
        const accessToken = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "15m" }
        );

        const refreshToken = jwt.sign(
            { id: user._id },
            process.env.JWT_REFRESH_SECRET,
            { expiresIn: "7d" }
        );

        res.json({ accessToken, refreshToken });
    } else {
        res.status(401).json({ message: "Invalid credentials" });
    }
});

// Protected Banking Route
router.get("/account", auth, (req, res) => {
    res.json({
        message: "Secure Banking Data",
        user: req.user
    });
});

module.exports = router;