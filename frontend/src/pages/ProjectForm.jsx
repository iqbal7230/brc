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
      api.get(`/projects/${id}`).then((res) => {
        const p = res.data;
        setForm({
          projectName: p.projectName || "",
          projectDeadline: p.projectDeadline ? new Date(p.projectDeadline).toISOString().slice(0,10) : "",
          revenue: p.revenue ?? "",
          remark: p.remark ?? "",
          meetingLink: p.meetingLink ?? "",
          client: {
            name: p.client?.name ?? "",
            company: p.client?.company ?? "",
            email: p.client?.email ?? "",
            requirement: p.client?.requirement ?? ""
          }
        });
      }).catch(() => {});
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
        client: form.client
      };
      if (!id || id === "new") {
        const res = await api.post("/projects", payload);
        navigate(`/projects/${res.data._id}`);
      } else {
        await api.patch(`/projects/${id}`, payload);
        navigate(`/projects/${id}`);
      }
    } catch (error) {
      setErr(error.response?.data?.message || "Save failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <Navbar />
      <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow mt-6">
        <h1 className="text-xl font-bold mb-4">{id && id !== "new" ? "Edit Project" : "Create Project"}</h1>
        {err && <div className="text-red-500 mb-2">{err}</div>}
        <form onSubmit={submit} className="space-y-3">
          <input value={form.projectName} onChange={(e)=>setForm({...form, projectName: e.target.value})} placeholder="Project name" className="w-full border p-2 rounded" required />
          <input value={form.projectDeadline} onChange={(e)=>setForm({...form, projectDeadline:e.target.value})} type="date" className="w-full border p-2 rounded" />
          <input value={form.revenue} onChange={(e)=>setForm({...form, revenue:e.target.value})} placeholder="Revenue" className="w-full border p-2 rounded" />
          <textarea value={form.remark} onChange={(e)=>setForm({...form, remark:e.target.value})} placeholder="Remark" className="w-full border p-2 rounded" />
          <input value={form.meetingLink} onChange={(e)=>setForm({...form, meetingLink:e.target.value})} placeholder="Meeting link" className="w-full border p-2 rounded" />

          <div className="border p-3 rounded">
            <h4 className="font-semibold mb-2">Client</h4>
            <input value={form.client.name} onChange={(e)=>setForm({...form, client: {...form.client, name: e.target.value}})} placeholder="Client name" className="w-full border p-2 rounded mb-2" />
            <input value={form.client.company} onChange={(e)=>setForm({...form, client: {...form.client, company: e.target.value}})} placeholder="Company" className="w-full border p-2 rounded mb-2" />
            <input value={form.client.email} onChange={(e)=>setForm({...form, client: {...form.client, email: e.target.value}})} placeholder="Email" className="w-full border p-2 rounded mb-2" />
            <textarea value={form.client.requirement} onChange={(e)=>setForm({...form, client: {...form.client, requirement: e.target.value}})} placeholder="Requirement" className="w-full border p-2 rounded" />
          </div>

          <div>
            <button disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded">{loading ? "Saving..." : "Save"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
