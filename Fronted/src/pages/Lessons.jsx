
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  PlayCircle,
  BookOpen,
  Clock,
  CheckCircle,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Lessons() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [courseTitle, setCourseTitle] = useState("");
  const [lessons, setLessons] = useState([]);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchLessons() {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/login");
          return;
        }

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/courses/${id}/lessons`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load lessons");
        }

        setCourseTitle(data.courseTitle);
        setLessons(data.lessons || []);
        setCompletedLessons(
          (data.completedLessons || []).map((lessonId) =>
            lessonId.toString()
          )
        );
        setProgress(data.progress || 0);
        setSelectedLesson(data.lessons?.[0] || null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchLessons();
  }, [id, navigate]);

  async function handleCompleteLesson() {
    if (!selectedLesson || saving) return;

    const lessonId = selectedLesson._id;

    if (completedLessons.includes(lessonId)) return;

    try {
      setSaving(true);

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/enrollments/${id}/lessons/${lessonId}/complete`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not complete lesson");
      }

      setCompletedLessons(
        data.completedLessons.map((lessonId) => lessonId.toString())
      );
      setProgress(data.progress);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const isLessonCompleted =
    selectedLesson &&
    completedLessons.includes(selectedLesson._id);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-10">
        <Link
          to="/dashboard"
          className="text-purple-600 font-semibold"
        >
          ← Back to Dashboard
        </Link>

        <h1 className="text-3xl font-bold text-gray-800 mt-6">
          {courseTitle || "Course Lessons"}
        </h1>

        {loading ? (
          <p className="mt-8 text-gray-500">Loading lessons...</p>
        ) : error && lessons.length === 0 ? (
          <p className="mt-8 text-red-600">{error}</p>
        ) : lessons.length === 0 ? (
          <div className="bg-white rounded-xl p-8 mt-8">
            <BookOpen size={40} className="text-purple-600" />
            <h2 className="text-xl font-bold mt-4">
              No Lessons Available
            </h2>
          </div>
        ) : (
          <>
            {/* Course Progress */}
            <div className="bg-white rounded-xl p-6 mt-8 shadow-sm">
              <div className="flex justify-between mb-3">
                <h2 className="font-bold text-gray-800">
                  Your Course Progress
                </h2>
                <span className="font-bold text-purple-700">
                  {progress}%
                </span>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-purple-600 h-3 rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p className="text-sm text-gray-500 mt-2">
                {completedLessons.length} of {lessons.length} lessons completed
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 mt-8">
              {/* Selected Lesson */}
              <section className="lg:col-span-2">
                <div className="bg-black rounded-xl overflow-hidden aspect-video flex items-center justify-center">
                  {selectedLesson?.videoUrl ? (
                    <iframe
                      key={selectedLesson._id}
                      src={selectedLesson.videoUrl}
                      title={selectedLesson.title}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <div className="text-center text-white p-6">
                      <PlayCircle size={55} className="mx-auto mb-3" />
                      <p>Video is not available for this lesson yet.</p>
                    </div>
                  )}
                </div>

                {selectedLesson && (
                  <div className="bg-white rounded-xl p-6 mt-5">
                    <h2 className="text-2xl font-bold text-gray-800">
                      {selectedLesson.title}
                    </h2>

                    <p className="text-gray-500 mt-3">
                      {selectedLesson.description ||
                        "Start learning this lesson."}
                    </p>

                    <p className="flex items-center gap-2 text-sm text-gray-500 mt-5">
                      <Clock size={17} />
                      {selectedLesson.duration}
                    </p>

                    <button
                      onClick={handleCompleteLesson}
                      disabled={isLessonCompleted || saving}
                      className={`mt-6 px-6 py-3 rounded-lg font-semibold flex items-center gap-2 ${
                        isLessonCompleted
                          ? "bg-green-100 text-green-700 cursor-not-allowed"
                          : "bg-purple-600 hover:bg-purple-700 text-white"
                      }`}
                    >
                      <CheckCircle size={20} />
                      {saving
                        ? "Saving..."
                        : isLessonCompleted
                          ? "Lesson Completed"
                          : "Mark as Complete"}
                    </button>

                    {error && (
                      <p className="text-red-600 text-sm mt-3">
                        {error}
                      </p>
                    )}
                  </div>
                )}
              </section>

              {/* Lesson List */}
              <aside className="bg-white rounded-xl shadow-sm p-5">
                <h2 className="text-xl font-bold text-gray-800 mb-5">
                  Course Content
                </h2>

                <p className="text-sm text-gray-500 mb-4">
                  {lessons.length} Lessons
                </p>

                <div className="space-y-3">
                  {lessons.map((lesson, index) => {
                    const completed = completedLessons.includes(lesson._id);
                    const selected = selectedLesson?._id === lesson._id;

                    return (
                      <button
                        key={lesson._id || index}
                        onClick={() => setSelectedLesson(lesson)}
                        className={`w-full text-left p-4 rounded-lg border transition ${
                          selected
                            ? "border-purple-600 bg-purple-50"
                            : "border-gray-200 hover:bg-gray-50"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          {completed ? (
                            <CheckCircle
                              size={22}
                              className="text-green-600 mt-1 shrink-0"
                            />
                          ) : (
                            <PlayCircle
                              size={22}
                              className="text-purple-600 mt-1 shrink-0"
                            />
                          )}

                          <div>
                            <h3 className="font-semibold text-gray-800">
                              {lesson.order || index + 1}. {lesson.title}
                            </h3>

                            <p className="text-sm text-gray-500 mt-1">
                              {lesson.duration}
                            </p>

                            {completed && (
                              <span className="text-xs text-green-600 font-semibold">
                                Completed
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </aside>
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Lessons;
