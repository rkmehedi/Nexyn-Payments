import React, { useContext } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { AuthContext } from "./AuthContextData";
import { FaGoogle } from "react-icons/fa";

const Register = () => {
  const { register, googleLogin } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const photoInput = e.target.photo.value;
    const password = e.target.password.value;

    if (!/[A-Z]/.test(password)) {
      toast.error("Password must contain an uppercase letter.");
      return;
    }
    if (!/[a-z]/.test(password)) {
      toast.error("Password must contain a lowercase letter.");
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }

    register(email, password, name, photoInput)
      .then(() => {
        Swal.fire({
          title: "Registration Successful!",
          text: "Welcome to Nexz Hobby",
          icon: "success",
          confirmButtonColor: "#e7717d",
          confirmButtonText: "Let's Go!",
        }).then(() => {
          navigate("/");
        });
      })
      .catch((err) => {
        toast.error(`${err.message}`);
      });
  };

  const handleGoogleLogin = () => {
    googleLogin()
      .then(() => {
        toast.success("You're in with Google!");
        navigate("/");
      })
      .catch(() => {
        toast.error("Google sign-in failed!");
      });
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-10">
      <form
        onSubmit={handleRegister}
        className="bg-[#F5EFFF] p-8 rounded-2xl shadow-xl w-full max-w-full"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-[#e7717d]">
          Create an Account
        </h2>

        <label className="font-medium">Your Name:</label>
        <input
          name="name"
          type="text"
          placeholder="Enter your name"
          required
          className="input input-bordered w-full mb-3 bg-white"
        />

        <label className="font-medium">Photo URL:</label>
        <input
          name="photo"
          type="text"
          placeholder="Photo URL (leave a space if none)"
          required
          className="input input-bordered w-full mb-3 bg-white"
        />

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
          placeholder="Enter a strong password"
          required
          className="input input-bordered w-full mb-5 bg-white"
        />

        <button
          type="submit"
          className="btn w-full mb-3 text-white bg-[#e7717d] hover:bg-purple-600"
        >
          Register Now
        </button>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="btn w-full mb-5 bg-white border border-gray-400 hover:bg-purple-600 hover:text-white text-gray-700"
        >
          <FaGoogle className="mr-2" color="blue" /> Try with Google
        </button>

        <p className="text-sm text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-purple-700 hover:underline">
            Login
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

export default Register;
