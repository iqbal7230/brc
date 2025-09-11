import React from "react";
import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 text-white px-6">
      {/* Title */}
      <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-center drop-shadow-lg">
        Welcome to <span className="text-yellow-300">Project Manager</span>
      </h1>

      {/* Subtitle */}
      <p className="text-lg md:text-xl mb-10 max-w-2xl text-center opacity-90 leading-relaxed">
        Manage your projects, clients, and meetings seamlessly. Collaborate
        effectively and track performance all in one place.
      </p>

      {/* Card with Buttons */}
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl p-10 flex flex-col items-center space-y-6 w-full max-w-md">
        <h2 className="text-2xl font-semibold">Get Started</h2>
        <div className="flex space-x-6">
          <Link
            to="/login"
            className="px-6 py-3 rounded-xl font-semibold bg-white text-indigo-600 hover:bg-gray-100 shadow-md transition transform hover:scale-105"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-6 py-3 rounded-xl font-semibold bg-indigo-700 hover:bg-indigo-800 shadow-md transition transform hover:scale-105"
          >
            Register
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
