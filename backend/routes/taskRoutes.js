
import express from "express";

import {
  createTask,
  getTasks,
  getMyTasks,
  updateTask,
  deleteTask
} from "../controllers/taskController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createTask);

// IMPORTANT: Keep this route before /:id
router.get("/my-tasks", protect, getMyTasks);

router.get("/team/:teamId", protect, getTasks);
router.put("/:id", protect, updateTask);
router.delete("/:id", protect, deleteTask);

export default router;
