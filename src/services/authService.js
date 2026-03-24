import { apiRequest } from "./api";

export const loginAPI = (form) => {
  return apiRequest("/token/", "POST", form);
};
export const userdata = (form) => {
  return apiRequest("/user/", "GET");
};