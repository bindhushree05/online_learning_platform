
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import jsPDF from "jspdf";

import {
  BookOpen,
  Clock,
  Award,
  TrendingUp,
  PlayCircle,
  CheckCircle,
  Download,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchEnrolledCourses() {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/login");
          return;
        }

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/enrollments/my-courses`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch courses");
        }

        setEnrolledCourses(data.enrollments || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchEnrolledCourses();
  }, [navigate]);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  function downloadCertificate(course) {
    const pdf = new jsPDF("landscape", "mm", "a4");

    const certificateId = `LH-${Date.now()}`;
    const completionDate = new Date().toLocaleDateString("en-IN");

    pdf.setDrawColor(126, 34, 206);
    pdf.setLineWidth(3);
    pdf.rect(10, 10, 277, 190);

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(30);
    pdf.setTextColor(126, 34, 206);
    pdf.text("LEARNHUB", 148.5, 40, { align: "center" });

    pdf.setFontSize(26);
    pdf.setTextColor(40, 40, 40);
    pdf.text("CERTIFICATE OF COMPLETION", 148.5, 65, {
      align: "center",
    });

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(16);
    pdf.text("This certificate is proudly presented to", 148.5, 88, {
      align: "center",
    });

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(25);
    pdf.setTextColor(126, 34, 206);
    pdf.text(user.name || "Student", 148.5, 108, {
      align: "center",
    });

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(16);
    pdf.setTextColor(40, 40, 40);
    pdf.text("For successfully completing the course", 148.5, 128, {
      align: "center",
    });

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(21);
    pdf.text(course.title, 148.5, 145, {
      align: "center",
      maxWidth: 240,
    });

    pdf.setFontSize(12);
    pdf.setFont("helvetica", "normal");
    pdf.text(`Completion Date: ${completionDate}`, 148.5, 165, {
      align: "center",
    });

    pdf.text(`Certificate ID: ${certificateId}`, 148.5, 175, {
      align: "center",
    });

    pdf.setFontSize(13);
    pdf.setTextColor(126, 34, 206);
    pdf.text("Keep Learning. Keep Growing.", 148.5, 187, {
      align: "center",
    });

    const safeCourseName = course.title.replace(/[^a-z0-9]/gi, "_");

    pdf.save(`${safeCourseName}_Certificate.pdf`);
  }

  const completedCourses = enrolledCourses.filter(
    (enrollment) => enrollment.progress === 100
  ).length;

  const inProgressCourses = enrolledCourses.filter(
    (enrollment) => enrollment.progress < 100
  ).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-10">

        {/* Welcome Section */}
        <div className="bg-purple-700 text-white rounded-2xl p-8">
          <h1 className="text-3xl font-bold">
            Welcome Back, {user.name || "Student"}!
          </h1>

          <p className="text-purple-100 mt-3">
            Continue your learning journey and achieve your goals.
          </p>

          <Link
            to="/courses"
            className="inline-block bg-white text-purple-700 px-6 py-3 rounded-lg mt-6 font-semibold"
          >
            Explore Courses
          </Link>

          <button
            onClick={handleLogout}
            className="ml-4 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold"
          >
            Logout
          </button>
        </div>

        {/* Statistics */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <BookOpen className="text-purple-600" size={30} />
            <h2 className="text-3xl font-bold mt-4">
              {enrolledCourses.length}
            </h2>
            <p className="text-gray-500 mt-1">Enrolled Courses</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <TrendingUp className="text-blue-600" size={30} />
            <h2 className="text-3xl font-bold mt-4">
              {inProgressCourses}
            </h2>
            <p className="text-gray-500 mt-1">Courses In Progress</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <Award className="text-green-600" size={30} />
            <h2 className="text-3xl font-bold mt-4">
              {completedCourses}
            </h2>
            <p className="text-gray-500 mt-1">Completed Courses</p>
          </div>

        </div>

        {/* My Courses */}
        <section className="mt-12">

          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              My Learning
            </h2>

            <Link to="/courses" className="text-purple-600 font-semibold">
              Browse Courses
            </Link>
          </div>

          {loading ? (
            <p className="text-gray-500">Loading your courses...</p>
          ) : error ? (
            <p className="text-red-500">{error}</p>
          ) : enrolledCourses.length === 0 ? (
            <div className="bg-white p-8 rounded-xl text-center">
              <BookOpen size={40} className="mx-auto text-purple-600" />

              <h3 className="text-xl font-bold mt-4">
                No Enrolled Courses Yet
              </h3>

              <p className="text-gray-500 mt-2">
                Explore our courses and start learning today!
              </p>

              <Link
                to="/courses"
                className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg mt-5"
              >
                Browse Courses
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

              {enrolledCourses.map((enrollment) => {
                const course = enrollment.course;
                const totalLessons = course.lessons?.length || 0;
                const completedCount =
                  enrollment.completedLessons?.length || 0;
                const isCompleted = enrollment.progress === 100;

                return (
                  <div
                    key={enrollment._id}
                    className="bg-white rounded-xl shadow-sm overflow-hidden"
                  >
                    {course.image ? (
                      <img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-44 object-cover"
                      />
                    ) : (
                      <div className="w-full h-44 bg-purple-100 flex items-center justify-center">
                        <BookOpen size={45} className="text-purple-600" />
                      </div>
                    )}

                    <div className="p-5">

                      <h3 className="text-lg font-bold text-gray-800">
                        {course.title}
                      </h3>

                      <p className="text-gray-500 text-sm mt-2">
                        Instructor: {course.instructor}
                      </p>

                      {/* Progress */}
                      <div className="flex justify-between text-sm mt-5 mb-2">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-semibold text-purple-700">
                          {enrollment.progress}%
                        </span>
                      </div>

                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-purple-600 h-2 rounded-full transition-all"
                          style={{
                            width: `${enrollment.progress}%`,
                          }}
                        />
                      </div>

                      <p className="text-sm text-gray-500 mt-3">
                        {completedCount} of {totalLessons} lessons completed
                      </p>

                      {/* Completion Status */}
                      {isCompleted && (
                        <div className="flex items-center gap-2 bg-green-50 text-green-700 p-3 rounded-lg mt-4">
                          <CheckCircle size={20} />
                          <span className="font-semibold text-sm">
                            Course Completed!
                          </span>
                        </div>
                      )}

                      {/* Certificate Download */}
                      {isCompleted && (
                        <button
                          onClick={() => downloadCertificate(course)}
                          className="w-full mt-4 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2"
                        >
                          <Download size={18} />
                          Download Certificate
                        </button>
                      )}

                      {/* Course Details */}
                      <div className="flex justify-between items-center mt-5">

                        <span className="text-gray-500 text-sm flex items-center gap-1">
                          <Clock size={16} />
                          {course.duration}
                        </span>

                        <Link
                          to={`/courses/${course._id}/lessons`}
                          className={`px-4 py-2 rounded-lg flex items-center gap-2 text-sm ${
                            isCompleted
                              ? "bg-green-600 text-white"
                              : "bg-purple-600 text-white"
                          }`}
                        >
                          <PlayCircle size={17} />
                          {isCompleted ? "Review Course" : "Continue"}
                        </Link>

                      </div>
                    </div>
                  </div>
                );
              })}

            </div>
          )}

        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Dashboard;
