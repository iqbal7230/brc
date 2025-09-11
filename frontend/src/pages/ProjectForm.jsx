import React, { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function ProjectForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    projectName: "",
    projectDeadline: "",
    revenue: "",
    remark: "",
    meetingLink: "",
    client: { name: "", company: "", email: "", requirement: "" },
  });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  useEffect(() => {
    if (id && id !== "new") {
      api
        .get(`/projects/${id}`)
        .then((res) => {
          const p = res.data;
          setForm({
            projectName: p.projectName || "",
            projectDeadline: p.projectDeadline
              ? new Date(p.projectDeadline).toISOString().slice(0, 10)
              : "",
            revenue: p.revenue ?? "",
            remark: p.remark ?? "",
            meetingLink: p.meetingLink ?? "",
            client: {
              name: p.client?.name ?? "",
              company: p.client?.company ?? "",
              email: p.client?.email ?? "",
              requirement: p.client?.requirement ?? "",
            },
          });
        })
        .catch(() => {});
    }
  }, [id]);

  async function submit(e) {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      const payload = {
        ...form,
        revenue: Number(form.revenue) || 0,
        client: form.client,
      };
      if (!id || id === "new") {
        await api.post("/projects", payload);
      } else {
        await api.patch(`/projects/${id}`, payload);
      }
      navigate("/dashboard");
    } catch (error) {
      setErr(error.response?.data?.message || "Save failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* <Navbar /> */}
      <div className="max-w-3xl mx-auto mt-10 bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">
          {id && id !== "new" ? "Edit Project" : "Create Project"}
        </h1>
        {err && (
          <div className="text-red-600 bg-red-100 border border-red-200 p-3 rounded mb-4 text-sm">
            {err}
          </div>
        )}
        <form onSubmit={submit} className="space-y-5">
          {/* Project Info */}
          <div className="grid gap-4 md:grid-cols-2">
            <input
              value={form.projectName}
              onChange={(e) =>
                setForm({ ...form, projectName: e.target.value })
              }
              placeholder="Project name"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              value={form.projectDeadline}
              onChange={(e) =>
                setForm({ ...form, projectDeadline: e.target.value })
              }
              type="date"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <input
              value={form.revenue}
              onChange={(e) => setForm({ ...form, revenue: e.target.value })}
              placeholder="Revenue"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              value={form.meetingLink}
              onChange={(e) =>
                setForm({ ...form, meetingLink: e.target.value })
              }
              placeholder="Meeting link"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <textarea
            value={form.remark}
            onChange={(e) => setForm({ ...form, remark: e.target.value })}
            placeholder="Remark"
            rows="3"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Client Info */}
          <div className="border p-4 rounded-xl bg-gray-50">
            <h4 className="font-semibold mb-4 text-gray-700">Client</h4>
            <div className="space-y-3">
              <input
                value={form.client.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    client: { ...form.client, name: e.target.value },
                  })
                }
                placeholder="Client name"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                value={form.client.company}
                onChange={(e) =>
                  setForm({
                    ...form,
                    client: { ...form.client, company: e.target.value },
                  })
                }
                placeholder="Company"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                value={form.client.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    client: { ...form.client, email: e.target.value },
                  })
                }
                placeholder="Email"
                type="email"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <textarea
                value={form.client.requirement}
                onChange={(e) =>
                  setForm({
                    ...form,
                    client: { ...form.client, requirement: e.target.value },
                  })
                }
                placeholder="Requirement"
                rows="3"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-end">
            <button
              disabled={loading}
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition transform hover:scale-[1.02] disabled:opacity-60"
            >
              {loading ? "Saving..." : "Save Project"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
