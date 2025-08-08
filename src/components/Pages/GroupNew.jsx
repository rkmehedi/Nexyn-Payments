import React, { useContext } from "react";
import { AuthContext } from "./AuthContextData";
import { toast } from "react-toastify";

const GroupNew = () => {
  const { user } = useContext(AuthContext);

  const handleCreateGroup = async (e) => {
    e.preventDefault();

    const form = e.target;
    const groupName = form.groupName.value;
    const category = form.category.value;
    const description = form.description.value;
    const meetingLocation = form.meetingLocation.value;
    const maxMembers = form.maxMembers.value;
    const startDate = form.startDate.value;
    const image = form.image.value;
    const creatorName = form.userName.value;
    const creatorEmail = form.userEmail.value;

    const newGroup = {
      groupName,
      category,
      description,
      meetingLocation,
      maxMembers: parseInt(maxMembers),
      startDate,
      image,
      creatorName,
      creatorEmail,
      createdAt: new Date().toISOString(),
    };

    try {
      const res = await fetch("https://nexz-hobby-server.vercel.app/groups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newGroup),
      });
      const data = await res.json();
      if (data.insertedId) {
        toast.success("Group created successfully!");
        form.reset();
      }
    } catch (error) {
      toast.error("Failed to create group.");
      console.log(error);
    }
  };
  return (
    <div className="max-w-3xl mx-auto bg-[#F5EFFF] shadow-lg rounded-2xl p-6 mt-10">
      <h2 className="text-3xl font-bold text-center mb-6 text-[#e7717d]">
        Create a Hobby Group
      </h2>
      <form
        onSubmit={handleCreateGroup}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div>
          <label className="block mb-1 font-semibold">Group Name</label>
          <input
            name="groupName"
            type="text"
            placeholder="Group Name"
            className="input input-bordered w-full bg-white"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Hobby Category</label>
          <select
            name="category"
            className="select select-bordered w-full bg-white"
            required
          >
            <option value="">Select Hobby Category</option>
            <option>Drawing & Painting</option>
            <option>Photography</option>
            <option>Video Gaming</option>
            <option>Fishing</option>
            <option>Running</option>
            <option>Cooking</option>
            <option>Reading</option>
            <option>Writing</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 font-semibold">Meeting Location</label>
          <input
            name="meetingLocation"
            type="text"
            placeholder="Meeting Location"
            className="input input-bordered w-full bg-white"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Max Members</label>
          <input
            name="maxMembers"
            type="number"
            placeholder="Max Members"
            className="input input-bordered w-full bg-white"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Start Date</label>
          <input
            name="startDate"
            type="date"
            className="input input-bordered w-full bg-white"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Image URL</label>
          <input
            name="image"
            type="text"
            placeholder="Image URL"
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
            placeholder="Description"
            className="textarea textarea-bordered w-full bg-white"
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="btn md:col-span-2 w-full text-white bg-[#e7717d] hover:bg-purple-600"
        >
          Create
        </button>
      </form>
    </div>
  );
};

export default GroupNew;
