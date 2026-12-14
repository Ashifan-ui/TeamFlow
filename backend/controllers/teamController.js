
import Team from "../models/Team.js";
import User from "../models/User.js";

export const createTeam = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Team name is required"
      });
    }

    const team = await Team.create({
      name: name.trim(),
      description: description || "",
      owner: req.user.id,
      members: [req.user.id]
    });

    res.status(201).json({
      success: true,
      message: "Team created successfully",
      team
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create team"
    });
  }
};

export const getTeams = async (req, res) => {
  try {
    const teams = await Team.find({
      members: req.user.id
    }).populate("owner", "name email");

    res.status(200).json({
      success: true,
      count: teams.length,
      teams
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch teams"
    });
  }
};

export const getTeamById = async (req, res) => {
  try {
    const team = await Team.findOne({
      _id: req.params.id,
      members: req.user.id
    })
      .populate("owner", "name email")
      .populate("members", "name email");

    if (!team) {
      return res.status(404).json({
        success: false,
        message: "Team not found"
      });
    }

    res.status(200).json({
      success: true,
      team
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch team"
    });
  }
};

// ADD TEAM MEMBER
export const addTeamMember = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email || !email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Member email is required"
      });
    }

    const team = await Team.findById(req.params.id);

    if (!team) {
      return res.status(404).json({
        success: false,
        message: "Team not found"
      });
    }

    // Only the team owner can add members
    if (team.owner.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Only the team owner can add members"
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase()
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User account not found"
      });
    }

    if (team.members.some(
      (member) => member.toString() === user._id.toString()
    )) {
      return res.status(400).json({
        success: false,
        message: "User is already a team member"
      });
    }

    team.members.addToSet(user._id);
    await team.save();

    await team.populate("members", "name email");

    res.status(200).json({
      success: true,
      message: "Team member added successfully",
      team
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add team member"
    });
  }
};
