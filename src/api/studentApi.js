import axiosClient from "./axiosClient";

export const searchStudents = (query) =>
  axiosClient.get("/students", { params: { query } });
export const getStudent = (id) => axiosClient.get(`/students/${id}`);
