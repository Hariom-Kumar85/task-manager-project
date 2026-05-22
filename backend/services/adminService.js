const User = require("../models/User");
const Task = require("../models/Task");

const getAllUsersService = async () => {
  return await User.find().select("-password");
};

const getAllTasksService = async () => {
  return await Task.find().populate("user", "name email");
};

module.exports = {
  getAllUsersService,
  getAllTasksService
};