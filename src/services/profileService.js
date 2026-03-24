import { apiRequest } from "./api";

export const getProfileData = () => {
  return apiRequest("/profile/");
};