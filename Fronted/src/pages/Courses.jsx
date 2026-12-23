
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Search, Clock, Star } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/courses`);

        if (!response.ok) {
          throw new Error("Unable to fetch courses");
        }

        const data = await response.json();
        setCourses(data.courses);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || course.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="bg-purple-700 text-white py-16 px-6 text-center">
        <h1 className="text-4xl font-bold">Explore Our Courses</h1>
        <p className="mt-4 text-purple-100">
          Learn new skills and take your career to the next level.
        </p>
      </section>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row gap-4 justify-between mb-8">
          <div className="flex items-center bg-white border rounded-lg px-4 py-3 flex-1">
            <Search className="text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full outline-none ml-3"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-white border rounded-lg px-4 py-3"
          >
            <option value="All">All Categories</option>
            <option value="Web Development">Web Development</option>
            <option value="Programming">Programming</option>
            <option value="Design">Design</option>
          </select>
        </div>

        {loading ? (
          <p className="text-center py-12 text-gray-500">
            Loading courses...
          </p>
        ) : error ? (
          <p className="text-center py-12 text-red-500">{error}</p>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Available Courses ({filteredCourses.length})
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCourses.map((course) => (
                <div
                  key={course._id}
                  className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition"
                >
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-48 object-cover"
                  />

                  <div className="p-5">
                    <span className="text-sm text-purple-600 font-semibold">
                      {course.category}
                    </span>

                    <h3 className="text-xl font-bold mt-2 text-gray-800">
                      {course.title}
                    </h3>

                    <p className="text-gray-500 mt-2 text-sm">
                      By {course.instructor}
                    </p>

                    <div className="flex justify-between mt-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Clock size={16} />
                        {course.duration}
                      </span>

                      <span className="flex items-center gap-1">
                        <Star size={16} className="text-yellow-500" />
                        {course.rating}
                      </span>
                    </div>

                    <div className="flex justify-between items-center mt-5">
                      <span className="text-xl font-bold text-purple-700">
                        ₹{course.price}
                      </span>

                      <Link
                        to={`/courses/${course._id}`}
                        className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
                      >
                        View Course
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredCourses.length === 0 && (
              <p className="text-center text-gray-500 py-12">
                No courses found. Try another search.
              </p>
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Courses;
