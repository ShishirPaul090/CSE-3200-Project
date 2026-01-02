// -------------------- LOAD DEPENDENCIES --------------------
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const fetch = require("node-fetch"); // for Gemini API
require("dotenv").config(); // Load environment variables

// -------------------- IMPORT MODELS --------------------
const User = require("./models/User");
const Chat = require("./models/Chat");

// -------------------- INITIALIZE APP --------------------
const app = express();
app.use(cors());
app.use(express.json());

// -------------------- ENV VARIABLES --------------------
const mongoURI = process.env.MONGO_URI;
const jwtSecret = process.env.JWT_SECRET;
const geminiKey = process.env.GEMINI_API_KEY;

// -------------------- CONNECT TO MONGODB --------------------
mongoose
  .connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1); // Stop server if DB connection fails
  });

// -------------------- ROUTES --------------------

// Test route
app.get("/", (req, res) => {
  res.send("Backend is working!");
});

// -------------------- USER AUTH --------------------

// Signup
app.post("/api/signup", async (req, res) => {
  const { email, password } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ email, password: hashedPassword });
    await user.save();

    const token = jwt.sign({ email }, jwtSecret, { expiresIn: "7d" });
    res.json({ token, email });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Login
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ email }, jwtSecret, { expiresIn: "7d" });
    res.json({ token, email });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Middleware to verify JWT
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1]; // Bearer <token>
  if (!token) return res.status(401).json({ message: "Unauthorized" });

  try {
    const decoded = jwt.verify(token, jwtSecret);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};

// -------------------- CHAT ROUTES --------------------

// Get user chat history
app.get("/api/chats", authenticate, async (req, res) => {
  const email = req.user.email;
  const chats = await Chat.find({ email }).sort({ createdAt: 1 });
  res.json(chats);
});

// Post a new question and get Gemini answer
app.post("/api/chats", authenticate, async (req, res) => {
  const { question } = req.body;
  const email = req.user.email;

  try {
    // ---------------- Gemini API call ----------------
    const response = await fetch(
      "https://generativeai.googleapis.com/v1beta2/models/text-bison-001:generateMessage",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${geminiKey}`,
        },
        body: JSON.stringify({
          prompt: question,
          temperature: 0.7,
          maxOutputTokens: 200,
        }),
      }
    );

    const data = await response.json();
    const answer = data?.candidates?.[0]?.content || "No answer from Gemini.";

    // ---------------- Save to MongoDB ----------------
    const chat = new Chat({ email, question, answer });
    await chat.save();

    res.json({ question, answer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error getting answer from Gemini API" });
  }
});

// -------------------- START SERVER --------------------
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
