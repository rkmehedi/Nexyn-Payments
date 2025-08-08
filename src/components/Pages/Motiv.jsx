import React from "react";
import { FaHandsHelping } from "react-icons/fa";
import club1 from "../../assets/club (1).jpg";
import club2 from "../../assets/club (2).jpg";
import club3 from "../../assets/club (3).jpg";
import { Fade, Slide } from "react-awesome-reveal";

const Motiv = () => {
  return (
    <div className="py-16 my-10 bg-[#F5EFFF] rounded-2xl shadow-md">
      <Slide>
        <h2 className="text-4xl font-semibold text-center text-gray-800 mb-4 font-sans flex justify-center items-center gap-3">
          <FaHandsHelping className="text-[#e7717d]" /> Volunteer Opportunities
        </h2>
      </Slide>
      <p className="text-center text-lg text-gray-600 max-w-3xl mx-auto mb-10">
        Some hobby groups are looking for passionate individuals to volunteer,
        help organize events, or support creative initiatives. Get involved,
        make friends, and grow your skills!
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        <div className="bg-[#FFF] p-6 rounded-xl shadow-md flex flex-col">
          <img
            src={club2}
            alt="Art Teaching Group"
            className="w-full h-40 object-cover rounded-md mb-4"
          />
          <h3 className="text-xl font-bold text-[#e7717d] mb-2">Art for All</h3>
          <p className="text-gray-700 mb-4">
            Join our weekend drawing sessions for underprivileged kids. We're
            looking for friendly volunteers who can help organize materials and
            mentor.
          </p>
          <button className="btn bg-[#e7717d] hover:bg-purple-600 text-white mt-auto">
            Apply to Volunteer
          </button>
        </div>

        <div className="bg-[#FFF] p-6 rounded-xl shadow-md flex flex-col">
          <img
            src={club3}
            alt="Cooking Group"
            className="w-full h-40 object-cover rounded-md mb-4"
          />
          <h3 className="text-xl font-bold text-[#e7717d] mb-2">
            Community Cooking Club
          </h3>
          <p className="text-gray-700 mb-4">
            We host monthly community kitchens. Volunteers needed to help prep
            food, serve, and manage the event flow.
          </p>
          <button className="btn bg-[#e7717d] hover:bg-purple-600 text-white mt-auto">
            Apply to Volunteer
          </button>
        </div>

        <div className="bg-[#FFF] p-6 rounded-xl shadow-md flex flex-col">
          <img
            src={club1}
            alt="Eco Green Club"
            className="w-full h-40 object-cover rounded-md mb-4"
          />
          <h3 className="text-xl font-bold text-[#e7717d] mb-2">
            Eco Green Club
          </h3>
          <p className="text-gray-700 mb-4">
            Help organize local park cleanups and environmental awareness
            events. Ideal for students and nature lovers!
          </p>
          <button className="btn bg-[#e7717d] hover:bg-purple-600 text-white mt-auto">
            Apply to Volunteer
          </button>
        </div>
      </div>
    </div>
  );
};

export default Motiv;
