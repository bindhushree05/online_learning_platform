
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { BookOpen, ArrowLeft } from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function AddCourse() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    instructor: "",
    category: "",
    price: "",
    duration: "",
    image: "",
    description: "",
    topics: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/courses`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...formData,
            price: Number(formData.price),
            topics: formData.topics
              .split(",")
              .map((topic) => topic.trim())
              .filter(Boolean),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add course");
      }

      setMessage("Course added successfully!");

      setTimeout(() => {
        navigate("/admin");
      }, 1200);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-4xl mx-auto px-6 py-10">

        <Link
          to="/admin"
          className="flex items-center gap-2 text-purple-600 mb-6"
        >
          <ArrowLeft size={18} />
          Back to Admin Dashboard
        </Link>

        <div className="bg-white rounded-2xl shadow-sm p-8">

          <div className="flex items-center gap-3 mb-8">
            <BookOpen size={32} className="text-purple-600" />

            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Add New Course
              </h1>

              <p className="text-gray-500 mt-1">
                Enter the course information below.
              </p>
            </div>
          </div>

          {message && (
            <p className="mb-5 p-3 rounded-lg bg-purple-50 text-purple-700">
              {message}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block font-medium mb-2">
                Course Title
              </label>

              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Example: Full Stack Development"
                className="w-full border rounded-lg p-3"
                required
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Instructor Name
              </label>

              <input
                name="instructor"
                value={formData.instructor}
                onChange={handleChange}
                placeholder="Enter instructor name"
                className="w-full border rounded-lg p-3"
                required
              />
            </div>

            <div className="grid md:grid-cols-2 gap-5">

              <div>
                <label className="block font-medium mb-2">
                  Category
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-3"
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Programming">Programming</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Cloud Computing">Cloud Computing</option>
                  <option value="Design">Design</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block font-medium mb-2">
                  Price (₹)
                </label>

                <input
                  type="number"
                  name="price"
                  min="0"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="Example: 999"
                  className="w-full border rounded-lg p-3"
                  required
                />
              </div>

            </div>

            <div>
              <label className="block font-medium mb-2">
                Course Duration
              </label>

              <input
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                placeholder="Example: 8 Weeks"
                className="w-full border rounded-lg p-3"
                required
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Course Image URL
              </label>

              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Course Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe what students will learn..."
                rows="4"
                className="w-full border rounded-lg p-3"
                required
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Topics
              </label>

              <input
                name="topics"
                value={formData.topics}
                onChange={handleChange}
                placeholder="HTML, CSS, JavaScript, React"
                className="w-full border rounded-lg p-3"
              />

              <p className="text-sm text-gray-500 mt-2">
                Separate topics using commas.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-semibold disabled:opacity-60"
            >
              {loading ? "Adding Course..." : "Add Course"}
            </button>

          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default AddCourse;
