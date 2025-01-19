"use client";
import React, { useState } from "react";
import { toast } from "sonner";

// Form Component
const CareerForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    email: "",
    linkedin: "",
    postType: "",
    resume: null,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, resume: e.target.files[0] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Replace with your actual submission logic
    // For example, you might send `formData` to your API here.
    // Assuming a mock submission:
    new Promise((resolve, reject) => {
      // Simulating successful submission
      setTimeout(resolve, 200); // Simulating async behavior
    })
      .then(() => {
        toast.success("Form submitted successfully!");
      })
      .catch((error) => {
        toast.error("There was an error submitting the form.");
      });
  };

  return (
    <form
      className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full px-6 py-4 md:px-16"
      onSubmit={handleSubmit}
    >
      <div>
        <label className="block text-sm mb-2">First Name</label>
        <input
          type="text"
          name="firstName"
          value={formData.firstName}
          onChange={handleInputChange}
          placeholder="First Name"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
          required
        />
      </div>
      <div>
        <label className="block text-sm mb-2">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="Email"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
          required
        />
      </div>
      <div>
        <label className="block text-sm mb-2">LinkedIn</label>
        <input
          type="text"
          name="linkedin"
          value={formData.linkedin}
          onChange={handleInputChange}
          placeholder="LinkedIn"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
      </div>
      <div>
        <label className="block text-sm mb-2">Post Type</label>
        <input
          type="text"
          name="postType"
          value={formData.postType}
          onChange={handleInputChange}
          placeholder="Post Type"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
      </div>
      <div>
        <label className="block text-sm mb-2">Upload Resume</label>
        <input
          type="file"
          onChange={handleFileChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
      </div>
      <div className="col-span-2 flex justify-center">
        <button
          type="submit"
          className="mx-auto block px-12 py-4 text-sm  bg-[#323334] text-white rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Submit
        </button>
      </div>
    </form>
  );
};

export default CareerForm;
