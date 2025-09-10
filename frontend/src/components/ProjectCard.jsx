import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <div className="border rounded p-4 shadow">
      <h2 className="text-lg font-bold">{project.projectName}</h2>
      <p>Deadline: {new Date(project.projectDeadline).toLocaleDateString()}</p>
      <p>Revenue: ${project.revenue}</p>
      <Link
        to={`/projects/${project._id}`}
        className="text-blue-500 underline"
      >
        View Details
      </Link>
    </div>
  );
}
