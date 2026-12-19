
const express = require("express");
const mongoose = require("mongoose");

const Course = require("../Models/Course");
const Enrollment = require("../Models/Enrollment");

const authMiddleware = require("../Middleware/authMiddleware");
const adminMiddleware = require("../Middleware/adminMiddleware");

const router = express.Router();

// GET all courses - Public
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: courses.length,
      courses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch courses",
    });
  }
});

// CREATE course - Admin only
router.post("/", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const {
      title,
      instructor,
      category,
      price,
      duration,
      image,
      description,
      topics,
      lessons,
    } = req.body;

    if (
      !title ||
      !instructor ||
      !category ||
      price === undefined ||
      price === "" ||
      !duration ||
      !description
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required course details",
      });
    }

    const newCourse = await Course.create({
      title,
      instructor,
      category,
      price,
      duration,
      image,
      description,
      topics,
      lessons,
    });

    res.status(201).json({
      success: true,
      message: "Course created successfully",
      course: newCourse,
    });
  } catch (error) {
    console.error("Course creation error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to create course",
    });
  }
});

// GET one course by ID - Public
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid course ID",
      });
    }

    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    res.status(200).json({
      success: true,
      course,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch course",
    });
  }
});

// GET lessons of an enrolled course
router.get("/:id/lessons", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid course ID",
      });
    }

    const course = await Course.findById(id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    const enrollment = await Enrollment.findOne({
      student: req.userId,
      course: id,
    });

    if (!enrollment) {
      return res.status(403).json({
        success: false,
        message: "Please enroll in this course to access lessons",
      });
    }

    res.status(200).json({
      success: true,
      courseTitle: course.title,
      lessons: course.lessons,
      completedLessons: enrollment.completedLessons,
      progress: enrollment.progress,
    });
  } catch (error) {
    console.error("Lessons fetch error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch lessons",
    });
  }
});

module.exports = router;
