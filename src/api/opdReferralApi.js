import axiosClient from "./axiosClient";

export const getOpdRecords = () => axiosClient.get("/records/opd");
export const getReferrals = () => axiosClient.get("/referrals");
export const createReferral = (data) =>
  axiosClient.post("/referrals", data);
