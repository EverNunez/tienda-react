import { Link } from "react-router-dom";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { useCart } from "../../hooks/useCart";
import { formatCurrency, calcDiscount } from "../../utils/formatCurrency";
import { Badge } from "../ui/Badge";

export const ProductCard = ({ product }) => {
  const { addItem } = useCart();

  const discount = product.originalPrice
    ? calcDiscount(product.originalPrice, product.price)
    : 0;

  return (
    <div className="card group overflow-hidden flex flex-col hover:shadow-md transition-shadow duration-300">
      {/* Imagen */}
      <Link to={`/productos/${product.id}`} className="relative overflow-hidden aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {discount > 0 && (
          <Badge variant="danger" className="absolute top-2 left-2">
            -{discount}%
          </Badge>
        )}
        {product.stock <= 5 && product.stock > 0 && (
          <Badge variant="warning" className="absolute top-2 right-2">
            ¡Quedan {product.stock}!
          </Badge>
        )}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Badge variant="danger">Sin stock</Badge>
          </div>
        )}
      </Link>

      {/* Contenido */}
      <div className="p-4 flex flex-col flex-1">
        <Badge variant="default" className="self-start capitalize mb-2">
          {product.category}
        </Badge>

        <Link to={`/productos/${product.id}`}>
          <h3 className="font-medium text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors line-clamp-2 mb-2">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(product.rating)
                    ? "text-yellow-400 fill-yellow-400"
                    : "text-gray-300 dark:text-gray-600"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {product.rating} ({product.reviews.toLocaleString()})
          </span>
        </div>

        {/* Precio */}
        <div className="flex items-center gap-2 mt-auto mb-3">
          <span className="font-display text-lg font-bold text-gray-900 dark:text-white">
            {formatCurrency(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              {formatCurrency(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Botón */}
        <button
          onClick={() => addItem(product)}
          disabled={product.stock === 0}
          className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 active:scale-95 text-sm"
        >
          <ShoppingCart className="w-4 h-4" />
          {product.stock === 0 ? "Sin stock" : "Agregar al carrito"}
        </button>
      </div>
    </div>
  );
};