import express from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";
import { getOverview, listProjects, assignProject, changeStatus, listUsers } from "../controllers/admin.controller.js";

const router = express.Router();

router.use(authenticate);
router.use(authorizeRoles("admin"));

router.get("/overview", getOverview);
router.get("/projects", listProjects); // query: page, limit, status
router.post("/projects/:projectId/assign", assignProject);
router.patch("/projects/:projectId/status", changeStatus);
router.get("/users", listUsers);

export default router;
