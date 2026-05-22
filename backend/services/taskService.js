const Task = require("../models/Task");

const createTaskService = async (taskData) => {
  return await Task.create(taskData);
};

const getTasksService = async (query) => {
  return await Task.find(query);
};

const getTaskById = async (id) => {
  return await Task.findById(id);
};

module.exports = {
  createTaskService,
  getTasksService,
  getTaskById
};