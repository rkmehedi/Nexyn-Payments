import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const Grouplist = () => {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://nexz-hobby-server.vercel.app/groups")
      .then((res) => res.json())
      .then((data) => {
        setLoading(false);
        setGroups(data);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <span className="flex min-h-[70vh] loading mx-auto justify-center items-center loading-spinner text-secondary"></span>
    );
  }

  return (
    <div className="min-h-[70vh] my-10 bg-[#F5EFFF] rounded-2xl px-4 py-10 ">
      <h2 className="text-3xl font-bold text-center mb-8 text-[#e7717d]">
        All Hobby Groups
      </h2>

      <div className="max-w-6xl mx-auto space-y-4">
        <div className="hidden md:grid grid-cols-12 bg-[#e7717d] text-white font-semibold px-4 py-2 rounded-t-xl">
          <div className="col-span-2">Group Image</div>
          <div className="col-span-2">Group Name</div>
          <div className="col-span-2">Category</div>
          <div className="col-span-2">Location</div>
          <div className="col-span-2">Max Members</div>
          <div className="col-span-2 text-right">Group Details</div>
        </div>

        {groups.map((group) => (
          <div
            key={group._id}
            className=" bg-[#fff] shadow-md rounded-xl px-4 py-4 hover:bg-[#CDC1FF] transition"
          >
            <div className="hidden md:grid grid-cols-12 items-center gap-4">
              <div className="col-span-2">
                <img
                  src={group.image}
                  alt={group.groupName}
                  className="w-20 h-16 object-cover rounded-md"
                />
              </div>
              <div className="col-span-2 font-semibold text-[#e7717d]">
                {group.groupName}
              </div>
              <div className="col-span-2">{group.category}</div>
              <div className="col-span-2">{group.meetingLocation}</div>
              <div className="col-span-2">{group.maxMembers}</div>
              <div className="col-span-2 text-right">
                <Link to={`/group/${group._id}`}>
                  <button className="btn bg-[#e7717d] hover:bg-purple-600 text-white px-4 py-1 rounded-lg">
                    See More
                  </button>
                </Link>
              </div>
            </div>

            <div className="md:hidden space-y-2">
              <div className="flex justify-center">
                <img
                  src={group.image}
                  alt={group.groupName}
                  className="w-full max-w-[280px] h-40 object-cover rounded-lg"
                />
              </div>
              <div className="text-center text-[#e7717d] font-semibold text-lg">
                {group.groupName}
              </div>
              <div className="text-sm text-gray-700">
                <span className="font-medium">Category:</span> {group.category}
              </div>
              <div className="text-sm text-gray-700">
                <span className="font-medium">Location:</span>{" "}
                {group.meetingLocation}
              </div>
              <div className="text-sm text-gray-700">
                <span className="font-medium">Max Members:</span>{" "}
                {group.maxMembers}
              </div>
              <div className="text-center pt-2">
                <Link to={`/group/${group._id}`}>
                  <button className="btn bg-[#e7717d] hover:bg-purple-600 text-white px-6 py-2 rounded-lg">
                    See More
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}

        {groups.length === 0 && (
          <div className="text-center mt-10 space-y-4">
            <p className="text-gray-600 text-lg">No hobby groups available.</p>
            <Link to="/createGroup">
              <button className="btn bg-[#e7717d] hover:bg-purple-600 text-white px-6 py-2 rounded-lg">
                Let's Create a New Group
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Grouplist;
