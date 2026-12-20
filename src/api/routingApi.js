import axiosClient from "./axiosClient";

export const createVisitRoute = (data) =>
  axiosClient.post("/routing", data);
export const getVisitRoute = (visitId) =>
  axiosClient.get(`/routing/${visitId}`);
