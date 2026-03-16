import api from "./api";

export const orderService = {
  create: async (orderData) => {
    const { data } = await api.post("/orders", orderData);
    return data;
  },

  getAll: async () => {
    const { data } = await api.get("/orders");
    return data;
  },
};