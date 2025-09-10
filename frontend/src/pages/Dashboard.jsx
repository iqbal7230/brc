import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import ProjectForm from "./ProjectForm";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/projects")
      .then((res) => setProjects(res.data))
      .catch((err) => {
        console.error("Failed to fetch projects:", err.response?.data || err.message);
      });
  }, []);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Projects</h1>
        <button
          onClick={() => navigate("/ProjectForm")}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Create Project
        </button>
      </div>

      {/* Project List */}
      {projects.length === 0 ? (
        <p>No projects found</p>
      ) : (
        <ul className="space-y-2">
          {projects.map((p, index) => (
            <li
              key={p.id || p._id || index} // ✅ ensures unique key
              className="border p-3 rounded shadow-sm hover:bg-gray-50"
            >
              {p.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
