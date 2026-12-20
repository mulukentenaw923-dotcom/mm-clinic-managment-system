import axiosClient from "./axiosClient";

export const getDrugStoreStock = () => axiosClient.get("/drug-store/stock");
export const addDrugStoreStock = (item) =>
  axiosClient.post("/drug-store/stock", item);
