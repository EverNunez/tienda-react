import api from "./api";
import productsData from "../data/products.json";

// Cambia a false para usar el backend real
const USE_FAKE_DATA = false;

export const productService = {
  getAll: async () => {
    if (USE_FAKE_DATA) {
      await new Promise((res) => setTimeout(res, 600));
      return productsData;
    }
    const { data } = await api.get("/products");
    return data;
  },

  getById: async (id) => {
    if (USE_FAKE_DATA) {
      await new Promise((res) => setTimeout(res, 400));
      const product = productsData.find((p) => p.id === Number(id));
      if (!product) throw new Error("Producto no encontrado");
      return product;
    }
    const { data } = await api.get(`/products/${id}`);
    return data;
  },

  getByCategory: async (category) => {
    if (USE_FAKE_DATA) {
      await new Promise((res) => setTimeout(res, 400));
      return productsData.filter((p) => p.category === category);
    }
    const { data } = await api.get(`/products?category=${category}`);
    return data;
  },
};