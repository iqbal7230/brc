import React, { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import Navbar from "../components/Navbar";
import formatDate from "../utils/formatDate";

export default function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState({ status: "", page: 1 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAll();
    fetchUsers();
  }, [filter.page, filter.status]);

  function fetchAll() {
    setLoading(true);
    const q = new URLSearchParams();
    if (filter.status) q.set("status", filter.status);
    q.set("page", filter.page);
    api.get(`/admin/projects?${q.toString()}`)
      .then((res) => setProjects(res.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }

  function fetchUsers() {
    api.get("/admin/users")
      .then(res => setUsers(res.data || []))
      .catch(() => {});
  }

  async function assign(projectId, userId) {
    try {
      await api.post(`/admin/projects/${projectId}/assign`, { userId });
      fetchAll();
    } catch (err) {
      alert("Failed to assign");
    }
  }

  async function changeStatus(projectId, status) {
    try {
      await api.patch(`/admin/projects/${projectId}/status`, { status });
      fetchAll();
    } catch {
      alert("Failed to change status");
    }
  }

  return (
    <div>
      <Navbar />
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Manage Projects</h1>

        <div className="flex gap-3 mb-4">
          <select className="border p-2 rounded" value={filter.status} onChange={(e)=>setFilter({...filter, status: e.target.value, page:1})}>
            <option value="">All</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {loading ? <p>Loading...</p> : (
          projects.length === 0 ? <p>No projects</p> : (
            <div className="space-y-4">
              {projects.map(p => (
                <div key={p._id} className="bg-white p-4 rounded shadow flex justify-between">
                  <div>
                    <div className="font-semibold">{p.projectName}</div>
                    <div className="text-sm text-gray-600">Deadline: {p.projectDeadline ? formatDate(p.projectDeadline) : "N/A"}</div>
                    <div className="text-sm">Client: {p.client?.name ?? "—"}</div>
                    <div className="text-sm">Assigned To: {p.assignedTo?.name ?? "Unassigned"}</div>
                  </div>

                  <div className="flex gap-2 items-center">
                    <select defaultValue="" onChange={(e)=>assign(p._id, e.target.value)} className="border p-2 rounded">
                      <option value="">Assign user</option>
                      {users.map(u => <option value={u._id} key={u._id}>{u.name} ({u.email})</option>)}
                    </select>

                    <select defaultValue={p.status} onChange={(e)=>changeStatus(p._id, e.target.value)} className="border p-2 rounded">
                      <option value="open">Open</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
}
