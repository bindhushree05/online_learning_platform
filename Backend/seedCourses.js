
const mongoose = require("mongoose");
require("dotenv").config();

const Course = require("./Models/Course");

const courses = [
  {
    title: "Complete React Developer Course",
    instructor: "John Smith",
    category: "Web Development",
    price: 999,
    duration: "12 hours",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600",
    description: "Learn React from the basics and build modern interactive web applications.",
    topics: ["React fundamentals", "Components and Props", "State and Hooks", "React Router", "Building real projects"],
    lessons: [
      {
        title: "Introduction to React",
        description: "Understand React and its importance.",
        videoUrl: "https://www.youtube.com/embed/SqcY0GlETPk",
        duration: "20 minutes",
        order: 1,
      },
      {
        title: "Components and Props",
        description: "Learn reusable components and passing data.",
        videoUrl: "https://www.youtube.com/embed/SqcY0GlETPk",
        duration: "30 minutes",
        order: 2,
      },
      {
        title: "State and Hooks",
        description: "Understand useState and useEffect.",
        videoUrl: "https://www.youtube.com/embed/SqcY0GlETPk",
        duration: "35 minutes",
        order: 3,
      },
    ],
  },
  {
    title: "Python Programming for Beginners",
    instructor: "Sarah Johnson",
    category: "Programming",
    price: 799,
    duration: "10 hours",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600",
    description: "Start your programming journey with Python and learn important programming concepts.",
    topics: ["Python basics", "Variables and Data Types", "Loops and Functions", "Lists and Dictionaries", "Mini projects"],
    lessons: [
      {
        title: "Introduction to Python",
        description: "Learn Python and its basic syntax.",
        videoUrl: "https://www.youtube.com/embed/kqtD5dpn9C8",
        duration: "20 minutes",
        order: 1,
      },
      {
        title: "Variables and Data Types",
        description: "Understand variables and data types.",
        videoUrl: "https://www.youtube.com/embed/kqtD5dpn9C8",
        duration: "25 minutes",
        order: 2,
      },
      {
        title: "Loops and Functions",
        description: "Learn loops and reusable functions.",
        videoUrl: "https://www.youtube.com/embed/kqtD5dpn9C8",
        duration: "30 minutes",
        order: 3,
      },
    ],
  },
  {
    title: "UI/UX Design Masterclass",
    instructor: "Alex Brown",
    category: "Design",
    price: 899,
    duration: "8 hours",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600",
    description: "Understand user experience and create beautiful, user-friendly interfaces.",
    topics: ["Design principles", "Wireframing", "User research", "Prototyping", "Visual design"],
    lessons: [
      {
        title: "Introduction to UI/UX",
        description: "Understand user interface and user experience.",
        videoUrl: "",
        duration: "20 minutes",
        order: 1,
      },
      {
        title: "Wireframing",
        description: "Learn how to create wireframes.",
        videoUrl: "",
        duration: "30 minutes",
        order: 2,
      },
    ],
  },
  {
    title: "Full Stack Web Development",
    instructor: "David Wilson",
    category: "Web Development",
    price: 1499,
    duration: "20 hours",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
    description: "Learn frontend and backend development to build complete web applications.",
    topics: ["HTML and CSS", "JavaScript", "React", "Node.js and Express", "MongoDB"],
    lessons: [
      {
        title: "Introduction to Web Development",
        description: "Understand frontend and backend development.",
        videoUrl: "",
        duration: "25 minutes",
        order: 1,
      },
      {
        title: "Frontend Development",
        description: "Learn HTML, CSS and JavaScript.",
        videoUrl: "",
        duration: "40 minutes",
        order: 2,
      },
      {
        title: "Backend Development",
        description: "Learn Node.js and Express.",
        videoUrl: "",
        duration: "40 minutes",
        order: 3,
      },
    ],
  },
  {
    title: "Java Programming",
    instructor: "Emily Davis",
    category: "Programming",
    price: 699,
    duration: "9 hours",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600",
    description: "Learn Java programming and object-oriented programming concepts.",
    topics: ["Java basics", "Object-oriented programming", "Classes and Objects", "Inheritance", "Exception handling"],
    lessons: [
      {
        title: "Introduction to Java",
        description: "Understand Java programming fundamentals.",
        videoUrl: "",
        duration: "20 minutes",
        order: 1,
      },
      {
        title: "Object-Oriented Programming",
        description: "Learn classes and objects.",
        videoUrl: "",
        duration: "35 minutes",
        order: 2,
      },
    ],
  },
  {
    title: "Graphic Design Fundamentals",
    instructor: "Michael Lee",
    category: "Design",
    price: 599,
    duration: "7 hours",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?w=600",
    description: "Learn the foundations of graphic design and visual communication.",
    topics: ["Color theory", "Typography", "Layout design", "Branding", "Design projects"],
    lessons: [
      {
        title: "Introduction to Graphic Design",
        description: "Understand graphic design fundamentals.",
        videoUrl: "",
        duration: "20 minutes",
        order: 1,
      },
      {
        title: "Color Theory and Typography",
        description: "Learn colors, fonts and visual communication.",
        videoUrl: "",
        duration: "30 minutes",
        order: 2,
      },
    ],
  },
];

async function seedCourses() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    for (const course of courses) {
      await Course.updateOne(
        { title: course.title },
        { $setOnInsert: course },
        { upsert: true }
      );

      await Course.updateOne(
        { title: course.title },
        { $set: { lessons: course.lessons } }
      );
    }

    console.log("Courses and lessons added successfully!");

    const count = await Course.countDocuments();
    console.log("Total courses in database:", count);
  } catch (error) {
    console.error("Error inserting courses:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedCourses();
