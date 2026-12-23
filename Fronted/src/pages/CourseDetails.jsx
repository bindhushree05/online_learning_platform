
import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Clock, Star, BookOpen, CheckCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [enrolling, setEnrolling] = useState(false);
  const [enrollMessage, setEnrollMessage] = useState("");

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/courses/${id}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Course not found");
        }

        setCourse(data.course);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  async function handleEnroll() {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setEnrolling(true);
      setEnrollMessage("");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/enrollments/${id}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Enrollment failed");
      }

      setEnrollMessage("Successfully enrolled in this course!");
    } catch (err) {
      setEnrollMessage(err.message);
    } finally {
      setEnrolling(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <p className="text-center py-20 text-gray-500">
          Loading course details...
        </p>
        <Footer />
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center">
          <h1 className="text-3xl font-bold">Course Not Found</h1>
          <p className="text-gray-500 mt-3">{error}</p>
          <Link to="/courses" className="text-purple-600 mt-4">
            Back to Courses
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="bg-purple-700 text-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-purple-200">{course.category}</p>

          <h1 className="text-4xl font-bold mt-3">
            {course.title}
          </h1>

          <p className="mt-4 text-purple-100 max-w-2xl">
            {course.description}
          </p>

          <div className="flex flex-wrap gap-6 mt-6 text-sm">
            <span>Instructor: {course.instructor}</span>

            <span className="flex items-center gap-1">
              <Star size={17} className="text-yellow-300" />
              {course.rating}
            </span>

            <span className="flex items-center gap-1">
              <Clock size={17} />
              {course.duration}
            </span>
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
        <section className="md:col-span-2 bg-white rounded-xl p-7 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-800">
            What You Will Learn
          </h2>

          <div className="grid sm:grid-cols-2 gap-4 mt-6">
            {course.topics.map((topic, index) => (
              <p key={index} className="flex gap-2 text-gray-600">
                <CheckCircle
                  className="text-green-500 shrink-0"
                  size={20}
                />
                {topic}
              </p>
            ))}
          </div>

          <div className="mt-10">
            <h2 className="text-2xl font-bold text-gray-800">
              About This Course
            </h2>

            <p className="text-gray-600 mt-4 leading-relaxed">
              {course.description}
            </p>
          </div>
        </section>

        <aside className="bg-white rounded-xl shadow-sm p-7 h-fit">
          <BookOpen size={40} className="text-purple-600" />

          <h2 className="text-3xl font-bold text-purple-700 mt-4">
            ₹{course.price}
          </h2>

          <p className="text-gray-500 mt-2">
            One-time course price
          </p>

          <button
            onClick={handleEnroll}
            disabled={enrolling}
            className="w-full text-center bg-purple-600 text-white py-3 rounded-lg mt-6 hover:bg-purple-700 disabled:opacity-50"
          >
            {enrolling ? "Enrolling..." : "Enroll Now"}
          </button>

          {enrollMessage && (
            <p className="text-sm text-center mt-4 text-purple-700">
              {enrollMessage}
            </p>
          )}

          <p className="text-sm text-gray-500 mt-4 text-center">
            Enroll to start learning.
          </p>
        </aside>
      </main>

      <Footer />
    </div>
  );
}

export default CourseDetails;
