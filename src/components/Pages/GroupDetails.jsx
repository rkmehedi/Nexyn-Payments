import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import ErrorSmall from "./ErrorSmall";

const GroupDetails = () => {
  const { id } = useParams();
  const [group, setGroup] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    fetch(`https://nexz-hobby-server.vercel.app/groups/${id}`)
      .then((res) => {
        if (!res.ok) {
          setNotFound(true);
        }
        return res.json();
      })
      .then((data) => {
        if (data?._id) {
          setGroup(data);
        } else {
          setNotFound(true);
        }
      })
      .catch((err) => {
        console.error(err);
        setNotFound(true);
      });
  }, [id]);

  if (notFound) {
    return <ErrorSmall />;
  }

  if (!group) {
    return (
      <span className="flex min-h-[70vh] loading mx-auto justify-center items-center loading-spinner text-secondary"></span>
    );
  }
  return (
    <div className="max-w-4xl mx-auto bg-[#F5EFFF] p-6 md:p-8 mt-10 rounded-3xl shadow-md border border-gray-200">
      <div className="rounded-xl overflow-hidden mb-6">
        <img
          src={group.image}
          alt={group.groupName}
          className="w-80% justify-center flex items-center mx-auto h-52 md:h-90 object-cover rounded-xl border border-gray-300"
        />
      </div>

      <h2 className="text-3xl font-bold text-[#e7717d] mb-6 text-center">
        <span className="text-black">Group Title: </span> {group.groupName}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-800 text-[15px]">
        <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200">
          <p className="font-semibold text-[#e7717d] mb-1">Category</p>
          <p>{group.category}</p>
        </div>
        <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200">
          <p className="font-semibold text-[#e7717d] mb-1">Meeting Location</p>
          <p>{group.meetingLocation}</p>
        </div>
        <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200">
          <p className="font-semibold text-[#e7717d] mb-1">Max Members</p>
          <p>{group.maxMembers}</p>
        </div>
        <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200">
          <p className="font-semibold text-[#e7717d] mb-1">Start Date</p>
          <p>{group.startDate}</p>
        </div>
        <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200">
          <p className="font-semibold text-[#e7717d] mb-1">Creator Name</p>
          <p>{group.creatorName}</p>
        </div>
        <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200">
          <p className="font-semibold text-[#e7717d] mb-1">Creator Email</p>
          <p>{group.creatorEmail}</p>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-xl font-bold text-[#e7717d] mb-2">Description</h3>
        <p className="bg-white p-4 rounded-lg text-gray-700 shadow-sm border border-gray-200 leading-relaxed text-sm">
          {group.description}
        </p>
      </div>

      <div className="mt-8 text-center">
        {new Date(group.startDate) < new Date() ? (
          <p className="text-red-600 font-semibold text-base bg-white inline-block px-4 py-2 rounded-xl shadow-sm border border-gray-300">
            This group is no longer active. Joining is closed.
          </p>
        ) : (
          <button className="bg-[#e7717d] hover:bg-purple-600 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition duration-300 text-sm">
            Join Group
          </button>
        )}
      </div>
    </div>
  );
};

export default GroupDetails;
