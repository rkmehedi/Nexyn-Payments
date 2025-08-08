import React, { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { AuthContext } from "./AuthContextData";
import { FaGoogle } from "react-icons/fa";

const Login = () => {
  const { login, googleLogin } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    login(email, password)
      .then(() => {
        Swal.fire({
          title: "Login Successful!",
          text: "Welcome back to Nexz Hobby!",
          icon: "success",
          confirmButtonColor: "#e7717d",
          confirmButtonText: "Continue",
        }).then(() => {
          navigate(from, { replace: true });
        });
      })
      .catch((err) => {
        toast.error(err.message || "Login failed!");
      });
  };

  const handleGoogleLogin = () => {
    googleLogin()
      .then(() => {
        toast.success("You're in with Google!");
        navigate(from, { replace: true });
      })
      .catch(() => {
        toast.error("Google sign-in failed!");
      });
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-10">
      <form
        onSubmit={handleLogin}
        className="bg-[#F5EFFF] p-8 rounded-2xl shadow-xl w-full max-w-full"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-[#e7717d]">
          Welcome to Login Page
        </h2>

        <label className="font-medium">Email Address:</label>
        <input
          name="email"
          type="email"
          placeholder="Enter your email"
          required
          className="input input-bordered w-full mb-3 bg-white"
        />

        <label className="font-medium">Password:</label>
        <input
          name="password"
          type="password"
          placeholder="Enter your password"
          required
          className="input input-bordered w-full mb-5 bg-white"
        />

        <button
          type="submit"
          className="btn w-full mb-3 text-white bg-[#e7717d] hover:bg-purple-600"
        >
          Login Now
        </button>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="btn w-full mb-5 bg-white border border-gray-400 hover:bg-purple-600 hover:text-white text-gray-700"
        >
          <FaGoogle className="mr-2" color="blue" /> Login with Google
        </button>

        <p className="text-sm text-center">
          Don’t have an account?{" "}
          <Link to="/register" className="text-purple-700 hover:underline">
            Register
          </Link>
        </p>

        <Link
          to="/"
          className="block mx-auto mt-3 py-2 text-center btn w-fit text-white bg-[#e7717d] hover:bg-purple-600"
        >
          Back to Home
        </Link>
      </form>
    </div>
  );
};

export default Login;
