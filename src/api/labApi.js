import axiosClient from "./axiosClient";

export const getLabRequests = () => axiosClient.get("/lab/requests");
export const updateLabRequest = (id, data) =>
  axiosClient.patch(`/lab/requests/${id}`, data);
