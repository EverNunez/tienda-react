import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { CheckCircle, Package } from "lucide-react";
import { useCart } from "../hooks/useCart";
import { Button } from "../components/ui/Button";
import { formatCurrency } from "../utils/formatCurrency";
import { orderService } from "../services/orderService";

const InputField = ({ label, error, ...props }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
      {label}
    </label>
    <input
      {...props}
      className={`w-full px-3 py-2.5 rounded-lg border transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 ${
        error
          ? "border-red-400 bg-red-50 dark:bg-red-900/20"
          : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
      }`}
    />
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

export const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, total, clearCart } = useCart();
  const [orderConfirmed, setOrderConfirmed] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (formData) => {
    setIsSubmitting(true);
    setServerError(null);

    try {
      const order = await orderService.create({
        items,
        total,
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        zip: formData.zip,
      });

      clearCart();
      setOrderConfirmed(order);
    } catch {
      setServerError("Error al procesar el pedido. Intenta de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Pantalla de confirmación
  if (orderConfirmed) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-2">
          ¡Pedido Confirmado!
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-4">
          Tu pedido ha sido procesado exitosamente
        </p>
        <div className="card p-4 mb-6">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Número de orden
          </p>
          <p className="font-display text-xl font-bold text-primary-600 mt-1">
            {orderConfirmed.id}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Total: <strong>{formatCurrency(orderConfirmed.total)}</strong>
          </p>
        </div>
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => navigate("/mis-pedidos")}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all flex items-center gap-2"
          >
            <Package className="w-4 h-4" />
            Ver mis pedidos
          </button>
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-all"
          >
            Seguir comprando
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-8">
        Finalizar Compra
      </h1>

      {serverError && (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-red-600 dark:text-red-400">{serverError}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Formulario */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="lg:col-span-3 space-y-6"
        >
          {/* Datos personales */}
          <div className="card p-6">
            <h2 className="font-semibold text-gray-900 dark:text-white mb-4">
              Datos de contacto
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                label="Nombre"
                placeholder="Juan"
                error={errors.firstName?.message}
                {...register("firstName", { required: "El nombre es requerido" })}
              />
              <InputField
                label="Apellido"
                placeholder="Pérez"
                error={errors.lastName?.message}
                {...register("lastName", { required: "El apellido es requerido" })}
              />
              <InputField
                label="Email"
                type="email"
                placeholder="juan@email.com"
                error={errors.email?.message}
                {...register("email", {
                  required: "El email es requerido",
                  pattern: { value: /\S+@\S+\.\S+/, message: "Email inválido" },
                })}
              />
              <InputField
                label="Teléfono"
                type="tel"
                placeholder="+1 234 567 890"
                error={errors.phone?.message}
                {...register("phone", { required: "El teléfono es requerido" })}
              />
            </div>
          </div>

          {/* Dirección */}
          <div className="card p-6">
            <h2 className="font-semibold text-gray-900 dark:text-white mb-4">
              Dirección de envío
            </h2>
            <div className="space-y-4">
              <InputField
                label="Dirección"
                placeholder="Calle 123, Apto 4"
                error={errors.address?.message}
                {...register("address", { required: "La dirección es requerida" })}
              />
              <div className="grid grid-cols-2 gap-4">
                <InputField
                  label="Ciudad"
                  placeholder="Asunción"
                  error={errors.city?.message}
                  {...register("city", { required: "La ciudad es requerida" })}
                />
                <InputField
                  label="Código Postal"
                  placeholder="1000"
                  error={errors.zip?.message}
                  {...register("zip", { required: "El CP es requerido" })}
                />
              </div>
            </div>
          </div>

          {/* Pago simulado */}
          <div className="card p-6">
            <h2 className="font-semibold text-gray-900 dark:text-white mb-4">
              Pago (simulado)
            </h2>
            <div className="space-y-4">
              <InputField
                label="Número de tarjeta"
                placeholder="4242 4242 4242 4242"
                error={errors.card?.message}
                {...register("card", { required: "El número de tarjeta es requerido" })}
              />
              <div className="grid grid-cols-2 gap-4">
                <InputField
                  label="Vencimiento"
                  placeholder="MM/AA"
                  error={errors.expiry?.message}
                  {...register("expiry", { required: "Requerido" })}
                />
                <InputField
                  label="CVV"
                  placeholder="123"
                  error={errors.cvv?.message}
                  {...register("cvv", { required: "Requerido" })}
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-all duration-200 active:scale-95 text-base"
          >
            {isSubmitting
              ? "Procesando..."
              : `Confirmar Pedido · ${formatCurrency(total)}`}
          </button>
        </form>

        {/* Resumen */}
        <div className="lg:col-span-2">
          <div className="card p-5 sticky top-24">
            <h2 className="font-semibold text-gray-900 dark:text-white mb-4">
              Resumen ({items.length} productos)
            </h2>
            <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 text-sm">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate text-gray-900 dark:text-white">
                      {item.name}
                    </p>
                    <p className="text-gray-500 dark:text-gray-400">
                      x{item.quantity}
                    </p>
                  </div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {formatCurrency(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
              <div className="flex justify-between font-bold text-gray-900 dark:text-white">
                <span>Total</span>
                <span className="font-display text-xl">
                  {formatCurrency(total)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};