import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, ArrowLeft, Truck } from "lucide-react";
import { productService } from "../services/productService";
import { useCart } from "../hooks/useCart";
import { Badge } from "../components/ui/Badge";
import { Spinner } from "../components/ui/Spinner";
import { formatCurrency, calcDiscount } from "../utils/formatCurrency";

export const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    let cancelled = false;
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await productService.getById(id);
        if (!cancelled) setProduct(data);
      } catch {
        if (!cancelled) setError("Producto no encontrado.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchProduct();
    return () => { cancelled = true; };
  }, [id]);

  const handleAddToCart = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return <Spinner className="py-40" size="lg" />;

  if (error) return (
    <div className="text-center py-20">
      <p className="text-red-500 mb-4">{error}</p>
      <Link to="/productos">
        <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all">
          ← Volver al catálogo
        </button>
      </Link>
    </div>
  );

  const discount = product.originalPrice
    ? calcDiscount(product.originalPrice, product.price)
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        to="/productos"
        className="inline-flex items-center gap-2 text-gray-500 hover:text-primary-600 transition-colors mb-6 text-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver al catálogo
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Imagen */}
        <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <Badge variant="default" className="self-start capitalize mb-3">
            {product.category}
          </Badge>

          <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-3">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(product.rating)
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-gray-600 dark:text-gray-400">
              {product.rating} · {product.reviews?.toLocaleString()} reseñas
            </span>
          </div>

          {/* Precio */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="font-display text-4xl font-bold text-gray-900 dark:text-white">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-xl text-gray-400 line-through">
                  {formatCurrency(product.originalPrice)}
                </span>
                <Badge variant="danger">-{discount}%</Badge>
              </>
            )}
          </div>

          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Features */}
          {product.features?.length > 0 && (
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                Características
              </h3>
              <ul className="space-y-2">
                {product.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-gray-600 dark:text-gray-400"
                  >
                    {/* ✅ Sin ícono Check — usamos un span simple */}
                    <span className="w-4 h-4 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0 text-green-600 text-xs font-bold">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Stock */}
          <div className="flex items-center gap-2 mb-6 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <Truck className="w-4 h-4 text-green-600 flex-shrink-0" />
            <span className="text-sm text-green-700 dark:text-green-400 font-medium">
              {product.stock > 0
                ? `En stock · ${product.stock} disponibles · Envío gratis`
                : "Sin stock"}
            </span>
          </div>

          {/* Botón — sin íconos condicionales para evitar el crash */}
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`w-full py-3 px-6 rounded-lg font-medium text-white transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
              added
                ? "bg-green-600 hover:bg-green-600"
                : "bg-primary-600 hover:bg-primary-700"
            }`}
          >
            {added ? "✓ ¡Agregado al carrito!" : "Agregar al carrito"}
          </button>
        </div>
      </div>
    </div>
  );
};