import { Link } from "react-router-dom";
import { ArrowRight, Truck, Shield, RefreshCw, Star } from "lucide-react";
import { Button } from "../components/ui/Button";
import { ProductCard } from "../components/product/ProductCard";
import { Spinner } from "../components/ui/Spinner";
import { useProducts } from "../hooks/useProducts";

// 🔧 FIX línea 77: el error "Icon is defined but never used" ocurría porque
// se desestructuraba { icon: Icon } dentro del .map() pero ESLint
// no reconocía el uso dentro del JSX al estar en un contexto de desestructuración
// inline. La solución es extraer el componente Feature fuera del render
// principal para que ESLint lo reconozca correctamente como componente React

const FEATURES = [
  { icon: Truck, title: "Envío Gratis", desc: "En pedidos mayores a $50" },
  { icon: Shield, title: "Compra Segura", desc: "Protección al comprador" },
  { icon: RefreshCw, title: "30 días devolución", desc: "Sin preguntas" },
  { icon: Star, title: "Soporte 24/7", desc: "Siempre disponible" },
];

const FeatureItem = ({ feature }) => {
  const IconComponent = feature.icon;
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-primary-50 dark:bg-primary-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
        <IconComponent className="w-5 h-5 text-primary-600" />
      </div>
      <div>
        <p className="font-semibold text-gray-900 dark:text-white text-sm">
          {feature.title}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">{feature.desc}</p>
      </div>
    </div>
  );
};

export const HomePage = () => {
  const { products, loading } = useProducts();

  const featured = Array.isArray(products) ? products.slice(0, 4) : [];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-blue-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-blue-300 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              +10,000 productos de calidad
            </div>

            <h1 className="font-display text-5xl md:text-6xl font-bold leading-tight mb-6">
              Compra Inteligente,{" "}
              <span className="text-yellow-300">Vive Mejor</span>
            </h1>

            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Descubre miles de productos de las mejores marcas. Envío gratis,
              devoluciones sin costo y los mejores precios del mercado.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/productos">
                <Button
                  size="lg"
                  className="bg-white text-primary-700 hover:bg-gray-50 font-bold"
                >
                  Ver Productos
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>

              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-medium rounded-lg border border-white/40 text-white hover:bg-white/10 transition-all duration-200"
              >
                Crear Cuenta Gratis
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {FEATURES.map((feature) => (
              <FeatureItem key={feature.title} feature={feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Productos destacados */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-white">
              Productos Destacados
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              Los más vendidos de esta semana
            </p>
          </div>
          <Link to="/productos">
            <Button variant="outline" className="hidden md:flex">
              Ver todos
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {loading ? (
          <Spinner className="py-20" size="lg" />
        ) : featured.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-400 py-12">
            No hay productos disponibles en este momento.
          </p>
        )}

        <div className="text-center mt-8 md:hidden">
          <Link to="/productos">
            <Button variant="outline">
              Ver todos los productos
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};
