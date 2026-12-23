
import { useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, User, Mail, Lock, Eye, EyeOff } from "lucide-react";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setMessage("");

    if (formData.password !== formData.confirmPassword) {
      setIsSuccess(false);
      setMessage("Passwords do not match!");
      return;
    }

    if (formData.password.length < 8) {
      setIsSuccess(false);
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/signup`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            password: formData.password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Signup failed");
      }

      setIsSuccess(true);
      setMessage("Account created successfully! You can now login.");

      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

    } catch (error) {
      setIsSuccess(false);
      setMessage(
        error.message === "Failed to fetch"
          ? "Cannot connect to the server. Please try again."
          : error.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-purple-50 flex items-center justify-center px-4 py-10">

      <div className="bg-white max-w-5xl w-full rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2">

        <div className="bg-purple-700 text-white p-10 flex flex-col justify-center">

          <BookOpen size={45} />

          <h1 className="text-4xl font-bold mt-8">
            Start Learning Today!
          </h1>

          <p className="text-purple-100 mt-4 leading-relaxed">
            Create your free account and discover
            hundreds of learning opportunities.
          </p>

          <div className="mt-10 space-y-3 text-purple-100">
            <p>✓ Learn at your own pace</p>
            <p>✓ Access quality courses</p>
            <p>✓ Track your progress</p>
          </div>

        </div>

        <div className="p-8 md:p-12">

          <h2 className="text-3xl font-bold text-gray-800">
            Create Account
          </h2>

          <p className="text-gray-500 mt-2">
            Join our learning community.
          </p>

          {message && (
            <p className={`mt-4 text-sm font-medium ${
              isSuccess ? "text-green-600" : "text-red-600"
            }`}>
              {message}
            </p>
          )}

          <form onSubmit={handleSignup} className="mt-7 space-y-4">

            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                Full Name
              </label>

              <div className="flex items-center border rounded-lg px-3">
                <User className="text-gray-400" size={20} />

                <input
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-3 outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                Email Address
              </label>

              <div className="flex items-center border rounded-lg px-3">
                <Mail className="text-gray-400" size={20} />

                <input
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-3 outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                Password
              </label>

              <div className="flex items-center border rounded-lg px-3">
                <Lock className="text-gray-400" size={20} />

                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Minimum 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full p-3 outline-none"
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                Confirm Password
              </label>

              <div className="flex items-center border rounded-lg px-3">
                <Lock className="text-gray-400" size={20} />

                <input
                  name="confirmPassword"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full p-3 outline-none"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                >
                  {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

          </form>

          <p className="text-center text-gray-600 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-purple-600 font-semibold">
              Login
            </Link>
          </p>

          <Link to="/" className="block text-center text-gray-500 mt-4 text-sm">
            Back to Home
          </Link>

        </div>
      </div>
    </div>
  );
}

export default Signup;
