import React, { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/admin/overview")
      .then(res => setStats(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <Navbar />
      <div className="max-w-6xl mx-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <Link to="/admin/projects" className="px-3 py-1 bg-blue-600 text-white rounded">Manage Projects</Link>
        </div>

        {loading ? <p>Loading...</p> : (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded shadow">
              <div className="text-sm text-gray-500">Total Projects</div>
              <div className="text-2xl font-semibold">{stats.totalProjects}</div>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <div className="text-sm text-gray-500">Open</div>
              <div className="text-2xl font-semibold">{stats.open}</div>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <div className="text-sm text-gray-500">In Progress</div>
              <div className="text-2xl font-semibold">{stats.inProgress}</div>
            </div>
            <div className="bg-white p-4 rounded shadow">
              <div className="text-sm text-gray-500">Completed</div>
              <div className="text-2xl font-semibold">{stats.completed}</div>
            </div>
            <div className="bg-white p-4 rounded shadow col-span-full md:col-span-2">
              <div className="text-sm text-gray-500">Total Users</div>
              <div className="text-2xl font-semibold">{stats.totalUsers}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
