import axiosClient from "./axiosClient";

export const getQueues = (department) =>
  axiosClient.get("/queues", { params: { department } });
export const createQueueTicket = (data) =>
  axiosClient.post("/queues", data);
export const updateQueueStatus = (id, status) =>
  axiosClient.patch(`/queues/${id}`, { status });
