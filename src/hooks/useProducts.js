import { useState, useEffect, useMemo } from "react";
import { productService } from "../services/productService";

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("todas");
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    let cancelled = false;

    const loadProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await productService.getAll();
        if (!cancelled) {
          setProducts(data);
        }
      } catch {
        // 🔧 FIX línea 23: se elimina completamente el parámetro del catch.
        // En JavaScript moderno (ES2019+) el catch puede usarse sin parámetro
        // cuando no necesitas el objeto de error. Esto elimina el warning
        // "defined but never used" sin necesidad de ningún prefijo
        if (!cancelled) {
          setError("Error al cargar los productos. Intenta de nuevo.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadProducts();

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (search.trim()) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "todas") {
      result = result.filter((p) => p.category === category);
    }

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return result;
  }, [products, search, category, sortBy]);

  const categories = ["todas", ...new Set(products.map((p) => p.category))];

  return {
    products: filteredProducts,
    loading,
    error,
    search,
    setSearch,
    category,
    setCategory,
    sortBy,
    setSortBy,
    categories,
    totalCount: filteredProducts.length,
  };
};