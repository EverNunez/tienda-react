import { useState, useEffect } from "react";
import { Package, ChevronDown, ChevronUp } from "lucide-react";
import { orderService } from "../services/orderService";
import { formatCurrency } from "../utils/formatCurrency";
import { Badge } from "../components/ui/Badge";
import { Spinner } from "../components/ui/Spinner";

const statusMap = {
  confirmado: { label: "Confirmado", variant: "success" },
  enviado: { label: "Enviado", variant: "primary" },
  entregado: { label: "Entregado", variant: "default" },
};

const DEFAULT_STATUS = { label: "Confirmado", variant: "success" };

const OrderCard = ({ order }) => {
  const [expanded, setExpanded] = useState(false);
  const status = statusMap[order?.status] ?? DEFAULT_STATUS;

  const formattedDate = order?.createdAt
    ? new Date(order.createdAt).toLocaleDateString("es-AR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Fecha no disponible";

  return (
    <div className="card overflow-hidden">
      <div
        className="p-5 flex items-center justify-between cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-primary-50 dark:bg-primary-900/30 rounded-lg flex items-center justify-center">
            <Package className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">
              {order?.id ?? "Sin ID"}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {formattedDate}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant={status.variant}>{status.label}</Badge>
          <span className="font-display font-bold text-gray-900 dark:text-white">
            {order?.total != null ? formatCurrency(order.total) : "—"}
          </span>
          {expanded ? (
            <ChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </div>
      </div>

      {expanded && (
        <div className="border-t border-gray-100 dark:border-gray-700 p-5">
          <div className="space-y-3">
            {order.items?.map((item, index) => (
              <div
                key={`${item.productId ?? "item"}-${index}`}
                className="flex gap-3 text-sm"
              >
                <img
                  src={item.product?.image}
                  alt={item.product?.name}
                  className="w-12 h-12 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <p className="font-medium text-gray-900 dark:text-white">
                    {item.product?.name}
                  </p>
                  <p className="text-gray-500 dark:text-gray-400">
                    Cantidad: {item.quantity}
                  </p>
                </div>
                <p className="font-medium text-gray-900 dark:text-white">
                  {formatCurrency(item.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const data = await orderService.getAll();
        setOrders(data);
      } catch {
        setError("Error al cargar los pedidos.");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-2">
        Mis Pedidos
      </h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">
        Historial de todas tus compras
      </p>

      {loading && <Spinner className="py-20" size="lg" />}

      {error && !loading && (
        <p className="text-center text-red-500 py-20">{error}</p>
      )}

      {!loading && !error && orders.length === 0 && (
        <div className="text-center py-20">
          <Package className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400 font-medium text-lg mb-2">
            No tienes pedidos aún
          </p>
          <p className="text-gray-400 dark:text-gray-500">
            Tus pedidos aparecerán aquí después de realizar una compra
          </p>
        </div>
      )}

      {!loading && !error && orders.length > 0 && (
        <div className="space-y-4">
          {orders.map((order, index) => (
            <OrderCard key={order?.id ?? `order-${index}`} order={order} />
          ))}
        </div>
      )}
    </div>
  );
};
