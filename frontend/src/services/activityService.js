import API from "./api";

// Get activity logs
export const getActivityLogs = async () => {
  const response = await API.get("/admin/logs");
  return response.data;
};