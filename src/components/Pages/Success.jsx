import React from "react";
import { MdMarkEmailRead } from "react-icons/md";
import { Fade, Slide } from "react-awesome-reveal";

const Success = () => {
  return (
    <div className=" py-16 my-10 bg-[#F5EFFF] rounded-2xl shadow-md">
      <div className="max-w-3xl mx-auto text-center">
        <Slide>
          <h2 className="text-4xl font-semibold text-gray-800 mb-4 font-sans flex justify-center items-center gap-2">
            <MdMarkEmailRead className="text-[#e7717d] text-5xl" />
            Stay in the Loop!
          </h2>
        </Slide>
        <p className="overflow-hidden text-lg text-gray-700 mb-8">
          <Fade delay={1e3} cascade damping={1e-1}>
            Subscribe to our newsletter to get the latest hobby tips, community
            stories, and exciting event updates – straight to your inbox!
          </Fade>
        </p>

        <form className="flex flex-col md:flex-row gap-4 justify-center items-center ">
          <input
            type="email"
            placeholder="Enter your email"
            className=" bg-[#FFF] w-full md:w-2/3 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#e7717d]"
            required
          />
          <button
            type="submit"
            className="bg-[#e7717d] hover:bg-purple-600 text-white px-6 py-3 rounded-lg transition-all duration-200"
          >
            Subscribe
          </button>
        </form>

        <p className="text-sm text-gray-600 mt-4">
          We respect your privacy.You can Unsubscribe anytime.
        </p>
      </div>
    </div>
  );
};

export default Success;
