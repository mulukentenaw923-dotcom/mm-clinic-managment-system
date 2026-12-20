import axiosClient from "./axiosClient";

export const getUsers = () => axiosClient.get("/users");
export const createUser = (user) => axiosClient.post("/users", user);
export const updateUser = (id, updates) =>
  axiosClient.patch(`/users/${id}`, updates);
