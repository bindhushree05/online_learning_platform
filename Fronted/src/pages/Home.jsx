
import { Search, BookOpen, Users, Award } from "lucide-react";
import Navbar from "../components/Navbar";
import CourseCard from "../components/CourseCard";
import Footer from "../components/Footer";

function Home() {
  const courses = [
    {
      title: "Complete React Development",
      instructor: "John Smith",
      price: 999,
      rating: 4.8,
      category: "Web Development",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600"
    },
    {
      title: "Python Programming",
      instructor: "Sarah Johnson",
      price: 799,
      rating: 4.7,
      category: "Programming",
      image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600"
    },
    {
      title: "UI/UX Design Masterclass",
      instructor: "David Miller",
      price: 899,
      rating: 4.9,
      category: "Design",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="bg-purple-50 px-8 py-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>
            <h1 className="text-5xl font-bold leading-tight text-gray-900">
              Learn New Skills.
              <span className="text-purple-600"> Build Your Future.</span>
            </h1>

            <p className="text-gray-600 mt-6 text-lg">
              Discover online courses, improve your skills and
              achieve your career goals with expert instructors.
            </p>

            <div className="flex mt-8 bg-white rounded-xl shadow-md p-2">
              <input
                type="text"
                placeholder="Search for courses..."
                className="flex-1 px-4 outline-none"
              />

              <button className="bg-purple-600 text-white px-6 py-3 rounded-lg">
                <Search size={20} />
              </button>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900"
              alt="Students learning together"
              className="rounded-3xl shadow-xl w-full"
            />
          </div>

        </div>
      </section>

      <section className="max-w-6xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-xl shadow-sm flex items-center gap-4">
            <BookOpen className="text-purple-600" size={35} />
            <div>
              <h3 className="font-bold text-2xl">100+</h3>
              <p className="text-gray-500">Online Courses</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm flex items-center gap-4">
            <Users className="text-purple-600" size={35} />
            <div>
              <h3 className="font-bold text-2xl">5,000+</h3>
              <p className="text-gray-500">Happy Students</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm flex items-center gap-4">
            <Award className="text-purple-600" size={35} />
            <div>
              <h3 className="font-bold text-2xl">50+</h3>
              <p className="text-gray-500">Expert Instructors</p>
            </div>
          </div>

        </div>
      </section>

      <section className="max-w-6xl mx-auto px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900">
          Popular Courses
        </h2>

        <p className="text-gray-500 mt-2 mb-8">
          Start learning with our most popular courses.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <CourseCard key={index} {...course} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
