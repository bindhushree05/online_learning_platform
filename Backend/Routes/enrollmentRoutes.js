
const express = require("express");
const mongoose = require("mongoose");

const Enrollment = require("../Models/Enrollment");
const Course = require("../Models/Course");
const authMiddleware = require("../Middleware/authMiddleware");

const router = express.Router();

// POST: Enroll in a course
router.post("/:courseId", authMiddleware, async (req, res) => {
  try {
    const { courseId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(courseId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid course ID",
      });
    }

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    const existingEnrollment = await Enrollment.findOne({
      student: req.userId,
      course: courseId,
    });

    if (existingEnrollment) {
      return res.status(409).json({
        success: false,
        message: "You are already enrolled in this course",
      });
    }

    const enrollment = await Enrollment.create({
      student: req.userId,
      course: courseId,
    });

    res.status(201).json({
      success: true,
      message: "Successfully enrolled!",
      enrollment,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "You are already enrolled in this course",
      });
    }

    res.status(500).json({
      success: false,
      message: "Enrollment failed",
    });
  }
});

// GET: Get logged-in student's enrolled courses
router.get("/my-courses", authMiddleware, async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      student: req.userId,
    })
      .populate("course")
      .sort({ enrolledAt: -1 });

    res.status(200).json({
      success: true,
      count: enrollments.length,
      enrollments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch enrolled courses",
    });
  }
});

// POST: Mark a lesson as completed
router.post(
  "/:courseId/lessons/:lessonId/complete",
  authMiddleware,
  async (req, res) => {
    try {
      const { courseId, lessonId } = req.params;

      if (
        !mongoose.Types.ObjectId.isValid(courseId) ||
        !mongoose.Types.ObjectId.isValid(lessonId)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid course or lesson ID",
        });
      }

      const course = await Course.findById(courseId);

      if (!course) {
        return res.status(404).json({
          success: false,
          message: "Course not found",
        });
      }

      const lesson = course.lessons.id(lessonId);

      if (!lesson) {
        return res.status(404).json({
          success: false,
          message: "Lesson not found",
        });
      }

      const enrollment = await Enrollment.findOne({
        student: req.userId,
        course: courseId,
      });

      if (!enrollment) {
        return res.status(403).json({
          success: false,
          message: "Please enroll in this course first",
        });
      }

      const alreadyCompleted = enrollment.completedLessons.some(
        (completedId) => completedId.toString() === lessonId
      );

      if (!alreadyCompleted) {
        enrollment.completedLessons.push(lessonId);

        const totalLessons = course.lessons.length;

        enrollment.progress =
          totalLessons > 0
            ? Math.round(
                (enrollment.completedLessons.length / totalLessons) * 100
              )
            : 0;

        await enrollment.save();
      }

      res.status(200).json({
        success: true,
        message: "Lesson marked as completed!",
        completedLessons: enrollment.completedLessons,
        progress: enrollment.progress,
      });
    } catch (error) {
      console.error("Lesson completion error:", error.message);

      res.status(500).json({
        success: false,
        message: "Failed to complete lesson",
      });
    }
  }
);

module.exports = router;
