import axiosClient from "./axiosClient";

export const getReports = (params) =>
  axiosClient.get("/reports", { params });
