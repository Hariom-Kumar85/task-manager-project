const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const {
  getLogs
} = require("../controllers/activityController");

// Get logs
router.get("/", protect, adminOnly, getLogs);

module.exports = router;