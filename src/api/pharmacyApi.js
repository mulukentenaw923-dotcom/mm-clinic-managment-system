import axiosClient from "./axiosClient";

export const getStock = () => axiosClient.get("/pharmacy/stock");
export const dispenseMedication = (data) =>
  axiosClient.post("/pharmacy/dispense", data);
