
import express from "express";

import {
  createTeam,
  getTeams,
  getTeamById,
  addTeamMember
} from "../controllers/teamController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createTeam);
router.get("/", protect, getTeams);
router.get("/:id", protect, getTeamById);

// Add a member to a team
router.post("/:id/members", protect, addTeamMember);

export default router;
