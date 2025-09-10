import React from "react";
import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
      <h1 className="text-5xl font-extrabold mb-6">Welcome to Project Manager</h1>
      <p className="text-lg mb-10 max-w-xl text-center">
        Manage your projects, clients, and meetings seamlessly. Collaborate
        effectively and track performance in one place.
      </p>

      <div className="flex space-x-6">
        <Link
          to="/login"
          className="px-6 py-3 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Login
        </Link>
        <Link
          to="/register"
          className="px-6 py-3 bg-indigo-800 rounded-lg font-semibold hover:bg-indigo-900 transition"
        >
          Register
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;
