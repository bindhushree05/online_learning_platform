
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const authRoutes = require("./Routes/authRoutes");
const courseRoutes = require("./Routes/courseRoutes");
const enrollmentRoutes = require("./Routes/enrollmentRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("LearnHub Backend is running!");
});

// Authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/enrollments", enrollmentRoutes);

// Start server and connect MongoDB
const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing in the .env file");
    }

    const mongoURI = process.env.MONGO_URI;

console.log("MongoDB URI loaded:", Boolean(mongoURI));
console.log("MongoDB URI starts correctly:", mongoURI?.startsWith("mongodb+srv://"));
console.log("MongoDB URI contains placeholder:", mongoURI?.includes("<") || mongoURI?.includes(">"));

await mongoose.connect(mongoURI);

    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Backend startup error:", error.message);
  }
}

startServer();
