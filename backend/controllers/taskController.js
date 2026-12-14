
import mongoose from "mongoose";
import Task from "../models/Task.js";
import Team from "../models/Team.js";

// CREATE TASK
export const createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      team,
      assignedTo,
      priority,
      dueDate
    } = req.body;

    if (!title || !title.trim() || !team) {
      return res.status(400).json({
        success: false,
        message: "Task title and team are required"
      });
    }

    if (!mongoose.isValidObjectId(team)) {
      return res.status(400).json({
        success: false,
        message: "Invalid team ID"
      });
    }

    const existingTeam = await Team.findById(team);

    if (!existingTeam) {
      return res.status(404).json({
        success: false,
        message: "Team not found"
      });
    }

    // Only the team owner can create and assign tasks
    if (existingTeam.owner.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Only the team manager can create tasks"
      });
    }

    // Check that the assigned user belongs to this team
    if (assignedTo) {
      if (!mongoose.isValidObjectId(assignedTo)) {
        return res.status(400).json({
          success: false,
          message: "Invalid assigned user ID"
        });
      }

      const isMember = existingTeam.members.some(
        (member) => member.toString() === assignedTo
      );

      if (!isMember) {
        return res.status(400).json({
          success: false,
          message: "Assigned user is not a member of this team"
        });
      }
    }

    const task = await Task.create({
      title: title.trim(),
      description: description || "",
      team,
      assignedTo: assignedTo || null,
      createdBy: req.user.id,
      priority: priority || "medium",
      dueDate: dueDate || null
    });

    await task.populate("assignedTo", "name email");

    res.status(201).json({
      success: true,
      message: "Task created and assigned successfully",
      task
    });
  } catch (error) {
    console.error("Create task error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to create task"
    });
  }
};

// GET ALL TEAM TASKS
export const getTasks = async (req, res) => {
  try {
    const existingTeam = await Team.findOne({
      _id: req.params.teamId,
      members: req.user.id
    });

    if (!existingTeam) {
      return res.status(404).json({
        success: false,
        message: "Team not found or access denied"
      });
    }

    const tasks = await Task.find({
      team: req.params.teamId
    })
      .populate("assignedTo", "name email")
      .populate("createdBy", "name email");

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks
    });
  } catch (error) {
    console.error("Get tasks error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch tasks"
    });
  }
};

// GET TASKS ASSIGNED TO LOGGED-IN USER
export const getMyTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      assignedTo: req.user.id
    })
      .populate("team", "name")
      .populate("createdBy", "name email")
      .populate("assignedTo", "name email");

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks
    });
  } catch (error) {
    console.error("Get my tasks error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch your tasks"
    });
  }
};

// UPDATE TASK
export const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    const team = await Team.findById(task.team);

    if (!team || !team.members.some(
      (member) => member.toString() === req.user.id
    )) {
      return res.status(403).json({
        success: false,
        message: "Access denied"
      });
    }

    const isManager = team.owner.toString() === req.user.id;
    const isAssignedMember =
      task.assignedTo?.toString() === req.user.id;

    if (isManager) {
      const allowedFields = [
        "title",
        "description",
        "status",
        "priority",
        "assignedTo",
        "dueDate"
      ];

      if (req.body.assignedTo) {
        if (!mongoose.isValidObjectId(req.body.assignedTo)) {
          return res.status(400).json({
            success: false,
            message: "Invalid assigned user ID"
          });
        }

        const isMember = team.members.some(
          (member) =>
            member.toString() === req.body.assignedTo
        );

        if (!isMember) {
          return res.status(400).json({
            success: false,
            message: "Assigned user is not a member of this team"
          });
        }
      }

      allowedFields.forEach((field) => {
        if (req.body[field] !== undefined) {
          task[field] = req.body[field];
        }
      });
    } else if (isAssignedMember) {
      if (
        Object.keys(req.body).some((field) => field !== "status")
      ) {
        return res.status(403).json({
          success: false,
          message: "You can only update your task status"
        });
      }

      if (!["todo", "in-progress", "completed"].includes(req.body.status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid task status"
        });
      }

      task.status = req.body.status;
    } else {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to update this task"
      });
    }

    await task.save();

    await task.populate("assignedTo", "name email");

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      task
    });
  } catch (error) {
    console.error("Update task error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to update task"
    });
  }
};

// DELETE TASK
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    const team = await Team.findById(task.team);

    if (!team || team.owner.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Only the team manager can delete tasks"
      });
    }

    await task.deleteOne();

    res.status(200).json({
      success: true,
      message: "Task deleted successfully"
    });
  } catch (error) {
    console.error("Delete task error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to delete task"
    });
  }
};
