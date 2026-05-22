const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");
const validateUserStatus = require("../validators/userValidator");

const {
  getAllUsers,
  deleteUser,
  updateUserStatus,
  getAllTasks,
  getActivityLogs,
  getAnalytics
} = require("../controllers/adminController");

// View all users
router.get("/users", protect, adminOnly, getAllUsers);

// Delete user
router.delete("/users/:id", protect, adminOnly, deleteUser);

// Update user status
router.put(
  "/users/:id/status",
  protect,
  adminOnly,
  validateUserStatus,
  updateUserStatus
);

// View all tasks
router.get("/tasks", protect, adminOnly, getAllTasks);

// View activity logs
router.get("/logs", protect, adminOnly, getActivityLogs);

// Analytics
router.get("/analytics", protect, adminOnly, getAnalytics);

module.exports = router;