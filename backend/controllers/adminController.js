const User = require("../models/User");
const Task = require("../models/Task");
const ActivityLog = require("../models/ActivityLog");

// View all users
const getAllUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

// Delete user
const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  await user.deleteOne();

  res.json({
    message: "User deleted successfully"
  });
};

// Update user status
const updateUserStatus = async (req, res) => {
  const { status } = req.body;

  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  user.status = status;
  await user.save();

  res.json({
    message: "User status updated",
    user
  });
};

// View all tasks
const getAllTasks = async (req, res) => {
  const tasks = await Task.find().populate("user", "name email");
  res.json(tasks);
};

// View activity logs
const getActivityLogs = async (req, res) => {
  const logs = await ActivityLog.find()
    .populate("user", "name email")
    .populate("task", "title")
    .sort({ createdAt: -1 });

  res.json(logs);
};

// Analytics
const getAnalytics = async (req, res) => {
  const totalUsers = await User.countDocuments();
  const totalTasks = await Task.countDocuments();
  const completedTasks = await Task.countDocuments({
    status: "Completed"
  });
  const pendingTasks = await Task.countDocuments({
    status: "Pending"
  });

  res.json({
    totalUsers,
    totalTasks,
    completedTasks,
    pendingTasks
  });
};

module.exports = {
  getAllUsers,
  deleteUser,
  updateUserStatus,
  getAllTasks,
  getActivityLogs,
  getAnalytics
};