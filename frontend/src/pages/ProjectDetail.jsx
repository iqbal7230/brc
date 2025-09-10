import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/axiosInstance";
import Navbar from "../components/Navbar";
import FileUpload from "../components/FileUpload";

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    api.get(`/projects/${id}`)
      .then(res => setProject(res.data))
      .catch(e => setErr("Failed to load"))
      .finally(() => setLoading(false));
  }, [id]);

  function onUploaded(att) {
    setProject((p) => ({ ...p, attachments: [...(p.attachments || []), att] }));
  }

  if (loading) return <div><Navbar/><div className="p-6">Loading...</div></div>;

  return (
    <div>
      <Navbar />
      <div className="max-w-4xl mx-auto p-6">
        {err && <div className="text-red-500">{err}</div>}
        <div className="bg-white p-6 rounded shadow">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold">{project.projectName}</h1>
              <p className="text-sm text-gray-600">Status: <span className="capitalize">{project.status}</span></p>
              <p className="mt-2">{project.remark}</p>
            </div>
            <div className="text-right">
              <Link to={`/projects/${id}/edit`} className="px-3 py-1 bg-yellow-500 text-white rounded">Edit</Link>
            </div>
          </div>

          <div className="mt-4">
            <h3 className="font-semibold">Meeting Link</h3>
            {project.meetingLink ? <a className="text-blue-600" href={project.meetingLink} target="_blank" rel="noreferrer">{project.meetingLink}</a> : <p className="text-gray-600">None</p>}
          </div>

          <div className="mt-4">
            <h3 className="font-semibold">Attachments</h3>
            <div className="space-y-2 mt-2">
              {(project.attachments && project.attachments.length > 0) ? (
                project.attachments.map((a, idx) => (
                  <div key={idx} className="p-2 border rounded">
                    <a href={a.url} target="_blank" rel="noreferrer" className="text-blue-600 underline">{a.originalname || a.filename}</a>
                    <div className="text-sm text-gray-500">{a.mimetype} • {a.size} bytes</div>
                  </div>
                ))
              ) : <p className="text-gray-600">No attachments</p>}
            </div>

            <div className="mt-4">
              <FileUpload projectId={id} onUploaded={onUploaded} />
            </div>
          </div>

          <div className="mt-4">
            <h3 className="font-semibold">Client</h3>
            {project.client ? (
              <ul className="list-disc pl-5">
                <li>Name: {project.client.name}</li>
                <li>Company: {project.client.company}</li>
                <li>Email: {project.client.email}</li>
                <li>Requirement: {project.client.requirement}</li>
              </ul>
            ) : <p className="text-gray-600">No client attached</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
