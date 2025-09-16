import React from "react";
import { FaBell, FaPlus } from "react-icons/fa";

export default function Header() {
  return (
    <header className="flex justify-between items-center bg-white p-4 shadow">
      {/* Search */}
      <input
        type="text"
        placeholder="Search students/alumni"
        className="border rounded-md px-4 py-2 w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Right actions */}
      <div className="flex space-x-3">
        <button className="p-2 bg-gray-200 rounded-full hover:bg-gray-300">
          <FaBell />
        </button>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md flex items-center space-x-2 hover:bg-blue-700">
          <FaPlus />
          <span>Add New Student/Alumni</span>
        </button>
      </div>
    </header>
  );
}
