import { X, ShoppingBag } from "lucide-react";
import { useCart } from "../../hooks/useCart";
import { CartItem } from "./CartItem";
import { Button } from "../ui/Button";
import { formatCurrency } from "../../utils/formatCurrency";
import { useNavigate } from "react-router-dom";

export const CartDrawer = () => {
  const { items, total, isOpen, closeCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    closeCart();
    navigate("/checkout");
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
          onClick={closeCart}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 h-full w-full max-w-sm bg-white dark:bg-gray-900 shadow-2xl z-50 flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white">
            Tu Carrito ({items.length})
          </h2>
          <button
            onClick={closeCart}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <ShoppingBag className="w-16 h-16 text-gray-300 dark:text-gray-600" />
              <div>
                <p className="font-medium text-gray-600 dark:text-gray-400">Tu carrito está vacío</p>
                <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
                  Agrega productos para comenzar
                </p>
              </div>
              <Button variant="outline" onClick={closeCart}>
                Ver productos
              </Button>
            </div>
          ) : (
            <div>
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-medium text-gray-700 dark:text-gray-300">Total</span>
              <span className="font-display text-xl font-bold text-gray-900 dark:text-white">
                {formatCurrency(total)}
              </span>
            </div>
            <Button className="w-full" size="lg" onClick={handleCheckout}>
              Proceder al Checkout
            </Button>
          </div>
        )}
      </div>
    </>
  );
};