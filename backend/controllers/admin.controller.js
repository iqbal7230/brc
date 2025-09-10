import Project from "../models/Project.js";
import User from "../models/User.js";
// import Client from "../models/Client.js";
import mongoose from "mongoose";

// get basic stats and overview
export async function getOverview(req, res) {
  const totalProjects = await Project.countDocuments();
  const open = await Project.countDocuments({ status: "open" });
  const inProgress = await Project.countDocuments({ status: "in_progress" });
  const completed = await Project.countDocuments({ status: "completed" });
  const totalUsers = await User.countDocuments();

  res.json({ totalProjects, open, inProgress, completed, totalUsers });
}

export async function listProjects(req, res) {
  const { page = 1, limit = 20, status } = req.query;
  const filter = {};
  if (status) filter.status = status;
  const projects = await Project.find(filter)
    .populate("assignedTo assignedBy client")
    .skip((page - 1) * limit)
    .limit(Number(limit))
    .sort({ createdAt: -1 });
  res.json(projects);
}

export async function assignProject(req, res) {
  const { projectId } = req.params;
  const { userId } = req.body;
  if (!mongoose.Types.ObjectId.isValid(userId)) return res.status(400).json({ message: "Invalid userId" });
  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ message: "User not found" });
  const project = await Project.findByIdAndUpdate(projectId, { assignedTo: userId, assignedBy: req.user._id }, { new: true });
  res.json(project);
}

export async function changeStatus(req, res) {
  const { projectId } = req.params;
  const { status } = req.body;
  const allowed = ["open","in_progress","completed","cancelled"];
  if (!allowed.includes(status)) return res.status(400).json({ message: "Invalid status" });
  const project = await Project.findByIdAndUpdate(projectId, { status }, { new: true });
  res.json(project);
}

export async function listUsers(req, res) {
  const users = await User.find().select("-passwordHash");
  res.json(users);
}
