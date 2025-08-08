import React from "react";
import { Link } from "react-router";

const ErrorSmall = () => {
  return (
    <div className="min-h-[70vh] bg-[#F5EFFF] flex flex-col items-center justify-center text-center py-6 rounded-2xl my-6 px-4">
      <h1 className="text-8xl font-extrabold text-purple-600 drop-shadow-md animate-bounce">
        4<span className="text-[#e7717d]">0</span>4
      </h1>
      <h2 className="text-3xl md:text-5xl font-bold text-purple-700 mt-4">
        Group Not Found
      </h2>
      <p className="text-gray-700 text-lg md:text-xl mt-2 mb-6 max-w-xl">
        The group you’re looking for doesn’t exist or has been removed. <br />
        Please double check the link or return to the homepage.
      </p>
      <Link
        to="/"
        className="inline-block bg-[#e7717d] text-white hover:bg-purple-600 font-semibold py-2 px-6 rounded-2xl shadow-lg transition duration-300"
      >
        Back to Homepage
      </Link>
    </div>
  );
};

export default ErrorSmall;
