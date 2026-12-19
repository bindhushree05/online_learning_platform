
import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5 bg-white shadow-sm">

      {/* Logo */}
      <div className="flex items-center gap-2">
        <BookOpen className="text-purple-600" size={30} />
        <h1 className="text-2xl font-bold text-purple-700">
          LearnHub
        </h1>
      </div>

      {/* Navigation links */}
      <div className="hidden md:flex items-center gap-6 text-gray-600">
        <Link to="/" className="hover:text-purple-600">Home</Link>
        <Link to="/courses" className="hover:text-purple-600">Courses</Link>
        <Link to="/about" className="hover:text-purple-600">About</Link>
        <Link to="/contact" className="hover:text-purple-600">Contact</Link>
        <Link to="/dashboard" className="hover:text-purple-600">
          Dashboard
        </Link>
      </div>

      {/* Login and Signup */}
      <div className="flex items-center gap-6">
        <Link
          to="/login"
          className="text-purple-700 font-semibold"
        >
          Login
        </Link>

        <Link
          to="/signup"
          className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700"
        >
          Sign Up
        </Link>
      </div>

    </nav>
  );
}

export default Navbar;
