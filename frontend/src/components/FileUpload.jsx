import React, { useState } from "react";
import api from "../api/axiosInstance";

export default function FileUpload({ projectId, onUploaded }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  async function handleUpload(e) {
    e.preventDefault();
    if (!file) return setErr("Select a file");
    setErr(null);
    setLoading(true);
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await api.post(`/projects/${projectId}/attachment`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setFile(null);
      onUploaded && onUploaded(res.data.attachment);
    } catch (error) {
      setErr(error.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleUpload} className="space-y-2">
      {err && <p className="text-red-500">{err}</p>}
      <input
        type="file"
        onChange={(e) => setFile(e.target.files?.[0])}
        className="block"
      />
      <div>
        <button disabled={loading} className="px-3 py-1 bg-green-600 text-white rounded">
          {loading ? "Uploading..." : "Upload"}
        </button>
      </div>
    </form>
  );
}
