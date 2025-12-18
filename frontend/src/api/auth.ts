import api from "./axios";

export const login = (data: { username: string; password: string }) =>
  api.post("/accounts/login/", data);

export const register = (data: {
  username: string;
  password: string;
  role: string;
}) => api.post("/accounts/register/", data);
