import { apiRequest } from "./api";

export const getDashboardData = () => {
  return apiRequest("/dashboard/");
};