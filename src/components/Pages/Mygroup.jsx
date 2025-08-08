import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { AuthContext } from "./AuthContextData";

const Mygroup = () => {
  const { user } = useContext(AuthContext);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.email) {
      setLoading(true);
      fetch(`https://nexz-hobby-server.vercel.app/groups/my?email=${user.email}`)
        .then((res) => res.json())
        .then((data) => {
          setGroups(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [user?.email]);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This group will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e7717d",
      cancelButtonColor: "#00ABE4",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        const res = await fetch(
          `https://nexz-hobby-server.vercel.app/groups/my/${id}?email=${user.email}`,
          {
            method: "DELETE",
          }
        );
        const data = await res.json();
        if (data.deletedCount > 0) {
          toast.success("Group deleted successfully");
          setGroups(groups.filter((group) => group._id !== id));
        }
      } catch (error) {
        toast.error("Failed to delete group");
        console.log(error);
      }
    }
  };

  if (loading) {
    return (
      <span className="flex min-h-[70vh] loading mx-auto justify-center items-center loading-spinner text-secondary"></span>
    );
  }

  return (
    <div className="min-h-[70vh] my-10 bg-[#F5EFFF] rounded-2xl py-10">
      <h2 className="text-3xl font-bold text-center mb-8 text-[#e7717d]">
        My Hobby Groups
      </h2>

      {groups.length === 0 ? (
        <div className="text-center mt-10 space-y-4">
          <p className="text-gray-600 text-lg">
            You haven't created any group yet.
          </p>
          <Link to="/createGroup">
            <button className="btn bg-[#e7717d] hover:bg-purple-600 text-white px-6 py-2 rounded-lg">
              Let's Create a New Group
            </button>
          </Link>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto px-4 space-y-4">
          <div className="hidden md:grid grid-cols-8 font-semibold text-white bg-[#e7717d] p-3 rounded-lg shadow">
            <span>Group Image</span>
            <span>Group Name</span>
            <span>Category</span>
            <span>Location</span>
            <span>Start Date</span>
            <span>Details</span>
            <span>Update</span>
            <span>Delete</span>
          </div>

          {groups.map((group) => (
            <div
              key={group._id}
              className="grid grid-cols-1 md:grid-cols-8 items-center bg-white p-3 rounded-lg hover:bg-[#CDC1FF] transition shadow-md text-gray-800 gap-4 md:gap-0"
            >
              <img
                src={group.image}
                alt={group.groupName}
                className="w-full md:w-20 h-16 object-cover rounded-md"
              />
              <p>{group.groupName}</p>
              <p>{group.category}</p>
              <p>{group.meetingLocation}</p>
              <p>{group.startDate}</p>

              <Link to={`/group/${group._id}`}>
                <button className="btn bg-blue-500 text-white hover:bg-blue-700 btn-sm">
                  Info
                </button>
              </Link>

              <Link to={`/updateGroup/${group._id}`}>
                <button className="btn bg-[#e7717d] text-white hover:bg-purple-600 btn-sm">
                  Update
                </button>
              </Link>

              <button
                onClick={() => handleDelete(group._id)}
                className="btn bg-red-600 text-white hover:bg-red-800 btn-sm w-fit "
              >
                Delete
              </button>
            </div>
          ))}

          <Link to="/createGroup">
            <button className="btn w-full bg-[#e7717d] hover:bg-purple-600 text-white px-6 py-2 rounded-lg">
              Create another New Group
            </button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Mygroup;
