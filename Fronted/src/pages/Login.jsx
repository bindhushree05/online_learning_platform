
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BookOpen, Mail, Lock, Eye, EyeOff } from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      setLoading(true);

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      // Store authentication details
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setIsSuccess(true);
      setMessage("Login successful! Welcome back.");

      // Navigate to student dashboard
      // Redirect based on user role
if (data.user.role === "admin") {
  navigate("/admin");
} else {
  navigate("/dashboard");
}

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
    <div className="min-h-screen flex items-center justify-center bg-purple-50 px-4 py-10">

      <div className="bg-white shadow-xl rounded-2xl overflow-hidden max-w-5xl w-full grid md:grid-cols-2">

        <div className="bg-purple-700 text-white p-10 flex flex-col justify-center">
          <BookOpen size={45} />

          <h1 className="text-4xl font-bold mt-8">
            Welcome Back!
          </h1>

          <p className="mt-4 text-purple-100 leading-relaxed">
            Continue your learning journey with us.
            Explore new courses and build your future.
          </p>

          <div className="mt-10">
            <p className="text-purple-200">
              Learn something new every day.
            </p>
          </div>
        </div>

        <div className="p-8 md:p-12">

          <h2 className="text-3xl font-bold text-gray-800">
            Login
          </h2>

          <p className="text-gray-500 mt-2">
            Enter your details to access your account.
          </p>

          {message && (
            <p className={`mt-4 text-sm font-medium ${
              isSuccess ? "text-green-600" : "text-red-600"
            }`}>
              {message}
            </p>
          )}

          <form onSubmit={handleLogin} className="mt-8 space-y-5">

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Email Address
              </label>

              <div className="flex items-center border rounded-lg px-3">
                <Mail className="text-gray-400" size={20} />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Password
              </label>

              <div className="flex items-center border rounded-lg px-3">
                <Lock className="text-gray-400" size={20} />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-3 outline-none"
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

            <div className="flex justify-between items-center text-sm">
              <label className="flex items-center gap-2 text-gray-600">
                <input type="checkbox" />
                Remember me
              </label>

              <a href="#" className="text-purple-600">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>

          <p className="text-center text-gray-600 mt-8">
            Don't have an account?{" "}
            <Link to="/signup" className="text-purple-600 font-semibold">
              Sign Up
            </Link>
          </p>

          <Link to="/" className="block text-center text-gray-500 mt-5 text-sm">
            Back to Home
          </Link>

        </div>
      </div>
    </div>
  );
}

export default Login;
