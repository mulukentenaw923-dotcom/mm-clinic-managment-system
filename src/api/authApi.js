import axiosClient from "./axiosClient";

<<<<<<< HEAD
export const register = (details) =>
  axiosClient.post("/auth/register", details);
=======
>>>>>>> 6a0c6977ae348d2df85b2850f0d4ec8b4aea11bd
export const login = (credentials) =>
  axiosClient.post("/auth/login", credentials);

export const getProfile = () => axiosClient.get("/auth/profile");
