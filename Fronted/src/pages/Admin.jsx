
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  GraduationCap,
  LogOut,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Admin() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token || user.role !== "admin") {
      navigate("/login");
      return;
    }

    async function fetchCourses() {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/courses`
        );

        const data = await response.json();

        if (response.ok) {
          setCourses(data.courses || data);
        }
      } catch (error) {
        console.error("Failed to fetch courses:", error);
      }
    }

    fetchCourses();
  }, [navigate, user.role]);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-10">

        <div className="bg-purple-700 text-white p-8 rounded-2xl flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">
              Admin Dashboard
            </h1>

            <p className="mt-2 text-purple-100">
              Welcome, {user.name || "Admin"}!
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-500 px-5 py-3 rounded-lg flex items-center gap-2"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <BookOpen className="text-purple-600" size={30} />
            <h2 className="text-3xl font-bold mt-4">
              {courses.length}
            </h2>
            <p className="text-gray-500">Total Courses</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <Users className="text-blue-600" size={30} />
            <h2 className="text-3xl font-bold mt-4">
              {students}
            </h2>
            <p className="text-gray-500">Total Students</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <GraduationCap className="text-green-600" size={30} />
            <h2 className="text-3xl font-bold mt-4">
              {courses.length}
            </h2>
            <p className="text-gray-500">Available Courses</p>
          </div>

        </div>

        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-6">
            Course Management
          </h2>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-gray-600">
              Manage all courses available on LearnHub.
            </p>

            <p className="text-sm text-gray-500 mt-3">
              Courses currently available: {courses.length}
            </p>

            <Link
              to="/admin/courses"
              className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg mt-5"
            >
              Manage Courses
            </Link>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

export default Admin;
