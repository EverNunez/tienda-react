import { Link } from "react-router-dom";
import { Home, Search } from "lucide-react";
import { Button } from "../components/ui/Button";

export const NotFoundPage = () => {
  return (
    <div className="max-w-md mx-auto px-4 py-24 text-center">
      <p className="font-display text-9xl font-bold text-gray-200 dark:text-gray-700">404</p>
      <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white mt-4 mb-2">
        Página no encontrada
      </h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">
        La página que buscas no existe o fue movida.
      </p>
      <div className="flex gap-3 justify-center">
        <Link to="/">
          <Button>
            <Home className="w-4 h-4" />
            Ir al inicio
          </Button>
        </Link>
        <Link to="/productos">
          <Button variant="outline">
            <Search className="w-4 h-4" />
            Ver productos
          </Button>
        </Link>
      </div>
    </div>
  );
};