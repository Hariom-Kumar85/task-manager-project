import API from "./api";

// Get all users
export const getAllUsers = async () => {
  const response = await API.get("/admin/users");
  return response.data;
};

// Delete user
export const deleteUser = async (id) => {
  const response = await API.delete(`/admin/users/${id}`);
  return response.data;
};

// Update user status
export const updateUserStatus = async (id, status) => {
  const response = await API.put(`/admin/users/${id}/status`, { status });
  return response.data;
};

// Get all tasks
export const getAllTasks = async () => {
  const response = await API.get("/admin/tasks");
  return response.data;
};

// Get analytics
export const getAnalytics = async () => {
  const response = await API.get("/admin/analytics");
  return response.data;
};