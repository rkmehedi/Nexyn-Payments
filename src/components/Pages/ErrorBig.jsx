import React from "react";
import { Link } from "react-router";

const ErrorBig = () => {
  return (
    <div className="min-h-[70vh] bg-[#F5EFFF] flex flex-col items-center justify-center text-center py-10 px-4 rounded-2xl mt-6">
      <h1 className="text-9xl font-extrabold text-primary drop-shadow-md animate-bounce">
        4<span className="text-error">0</span>4
      </h1>

      <h2 className="text-3xl md:text-5xl font-bold text-secondary mt-4">
        Page Not Found
      </h2>

      <p className="text-base-content text-lg md:text-xl mt-3 mb-6 max-w-xl">
        Oops! The page you're looking for doesn't exist or has been moved. Let’s
        get you back to your hobbies!
      </p>

      <Link
        to="/"
        className="btn bg-[#e7717d] text-white hover:bg-purple-600 font-semibold px-6 py-2 rounded-2xl shadow transition duration-300"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default ErrorBig;
