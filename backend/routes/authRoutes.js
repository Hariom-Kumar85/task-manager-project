const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser
} = require("../controllers/authController");

const validateAuth = require("../validators/authValidator");

router.post("/register", validateAuth, registerUser);
router.post("/login", validateAuth, loginUser);

module.exports = router;