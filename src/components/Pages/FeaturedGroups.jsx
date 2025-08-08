import React, { useEffect, useState } from "react";
import { FcCalendar } from "react-icons/fc";
import { Link } from "react-router";
import { Fade, Slide } from "react-awesome-reveal";

const FeaturedGroups = () => {
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    fetch("https://nexz-hobby-server.vercel.app/groups")
      .then((res) => res.json())
      .then((data) => {
        const currentDate = new Date();

        const ongoingGroups = data
          .filter((group) => new Date(group.startDate) >= currentDate)
          .slice(0, 6);

        setGroups(ongoingGroups);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="py-16 my-10 bg-[#F5EFFF] rounded-2xl shadow-md ">
      <Slide>
        <h1 className="text-4xl font-medium text-gray-800 mb-12 text-center font-sans">
          Currently Ongoing Featured Groups
        </h1>
      </Slide>

      <p className="overflow-hidden text-gray-600 max-w-2xl mx-auto mb-10 text-lg text-center">
        <Fade delay={1e3} cascade damping={1e-1}>
          Discover your passion with our featured hobby—where fun meets
          creativity every day!
        </Fade>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        {groups.map((group) => (
          <div
            key={group._id}
            className="bg-[#FFF] rounded-2xl shadow-xl overflow-hidden transition-transform duration-300 hover:scale-[1.02]"
          >
            <img
              src={group.image}
              alt={group.groupName}
              className="w-full h-48 "
            />

            <div className="p-5 space-y-3">
              <h3 className="text-2xl font-bold text-[#e7717d]">
                {group.groupName}
              </h3>
              <p className="text-gray-700 font-medium">
                Category: {group.category}
              </p>
              <div className="flex gap-2">
                <FcCalendar />{" "}
                <p className="text-sm text-gray-600">
                  {" "}
                  Starts: {group.startDate}
                </p>
              </div>

              <div className="text-right">
                <Link to={`/group/${group._id}`}>
                  <button className="btn bg-[#e7717d] hover:bg-purple-600 text-white px-4 py-2 rounded-md">
                    View Details
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedGroups;
