import api from "./axiosInstance";

export async function loginUser(credentials) {
  const response = await api.post("/auth/login", credentials);
  return response.data;
}

export async function registerUser(credentials) {
  const response = await api.post("/auth/register", credentials);
  return response.data;
}

export async function getMyProfile() {
  const response = await api.get("/user/me");
  return response.data;
}