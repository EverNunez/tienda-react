import { Link } from "react-router-dom";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "../hooks/useCart";
import { CartItem } from "../components/cart/CartItem";
import { Button } from "../components/ui/Button";
import { formatCurrency } from "../utils/formatCurrency";

export const CartPage = () => {
  const { items, total, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <ShoppingBag className="w-20 h-20 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
        <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Tu carrito está vacío
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          ¡Agrega algunos productos para empezar!
        </p>
        <Link to="/productos">
          <Button size="lg">Ver Productos</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-8">
        Tu Carrito
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="card p-4">
              <CartItem item={item} />
            </div>
          ))}
          <button
            onClick={clearCart}
            className="text-sm text-red-500 hover:text-red-700 transition-colors"
          >
            Vaciar carrito
          </button>
        </div>

        {/* Summary */}
        <div className="card p-6 h-fit sticky top-24">
          <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-4">
            Resumen del Pedido
          </h2>

          <div className="space-y-3 mb-4 text-sm">
            <div className="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} artículos)</span>
              <span>{formatCurrency(total)}</span>
            </div>
            <div className="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Envío</span>
              <span className="text-green-600 font-medium">
                {total >= 50 ? "Gratis" : formatCurrency(9.99)}
              </span>
            </div>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mb-6">
            <div className="flex justify-between font-bold text-gray-900 dark:text-white">
              <span>Total</span>
              <span className="font-display text-2xl">
                {formatCurrency(total >= 50 ? total : total + 9.99)}
              </span>
            </div>
          </div>

          <Link to="/checkout">
            <Button size="lg" className="w-full">
              Finalizar Compra
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};