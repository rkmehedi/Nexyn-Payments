import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContextData";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router";

const UpdateGroup = () => {
  const { user } = useContext(AuthContext);
  const { id } = useParams();
  const navigate = useNavigate();
  const [group, setGroup] = useState(null);

  useEffect(() => {
    fetch(`https://nexz-hobby-server.vercel.app/groups/${id}`)
      .then((res) => res.json())
      .then((data) => setGroup(data))
      .catch((err) => console.error(err));
  }, [id]);

  const handleUpdateGroup = async (e) => {
    e.preventDefault();

    const form = e.target;
    const updatedGroup = {
      groupName: form.groupName.value,
      category: form.category.value,
      description: form.description.value,
      meetingLocation: form.meetingLocation.value,
      maxMembers: form.maxMembers.value,
      startDate: form.startDate.value,
      image: form.image.value,
    };

    try {
      const res = await fetch(
        `https://nexz-hobby-server.vercel.app/groups/${id}?email=${user.email}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedGroup),
        }
      );

      const data = await res.json();
      if (data.modifiedCount > 0) {
        toast.success("Group updated successfully!");
        navigate("/myGroups");
      } else if (Object.keys(data).length === 0) {
        toast.error("You are trying to edit someone else group.");
      } else {
        toast.info("No changes made.");
      }
    } catch {
      toast.error("Failed to update group.");
    }
  };

  if (!group)
    return (
      <span className="flex min-h-[70vh] loading mx-auto justify-center items-center loading-spinner text-secondary"></span>
    );

  return (
    <div className="max-w-3xl mx-auto bg-[#F5EFFF] shadow-lg rounded-2xl p-6 mt-10">
      <h2 className="text-3xl font-bold text-center mb-6 text-[#e7717d]">
        Update Hobby Group
      </h2>
      <form
        onSubmit={handleUpdateGroup}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div>
          <label className="block mb-1 font-semibold">Group Name</label>
          <input
            name="groupName"
            defaultValue={group.groupName}
            className="input input-bordered w-full bg-white"
            required
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Hobby Category</label>
          <select
            name="category"
            defaultValue={group.category}
            className="select select-bordered w-full bg-white"
            required
          >
            <option>Drawing & Painting</option>
            <option>Photography</option>
            <option>Video Gaming</option>
            <option>Fishing</option>
            <option>Running</option>
            <option>Cooking</option>
            <option>Reading</option>
            <option>Writing</option>
          </select>
        </div>
        <div>
          <label className="block mb-1 font-semibold">Meeting Location</label>
          <input
            name="meetingLocation"
            defaultValue={group.meetingLocation}
            className="input input-bordered w-full bg-white"
            required
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Max Members</label>
          <input
            name="maxMembers"
            type="number"
            defaultValue={group.maxMembers}
            className="input input-bordered w-full bg-white"
            required
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Start Date</label>
          <input
            name="startDate"
            type="date"
            defaultValue={group.startDate}
            className="input input-bordered w-full bg-white"
            required
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Image URL</label>
          <input
            name="image"
            defaultValue={group.image}
            className="input input-bordered w-full bg-white"
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Your Name</label>
          <input
            name="userName"
            type="text"
            value={user?.displayName || "Unknown"}
            readOnly
            className="input input-bordered w-full bg-white"
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Your Email</label>
          <input
            name="userEmail"
            type="email"
            value={user?.email || "Unknown"}
            readOnly
            className="input input-bordered w-full bg-white"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block mb-1 font-semibold">Description</label>
          <textarea
            name="description"
            defaultValue={group.description}
            className="textarea textarea-bordered w-full bg-white"
            required
          ></textarea>
        </div>
        <button
          type="submit"
          className="btn md:col-span-2 w-full text-white bg-[#e7717d] hover:bg-purple-600"
        >
          Update Group
        </button>
      </form>
    </div>
  );
};

export default UpdateGroup;
