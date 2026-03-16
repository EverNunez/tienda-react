import { Link } from "react-router-dom";
import { Package, Github, Twitter } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-primary-600 rounded-lg flex items-center justify-center">
              <Package className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-gray-900 dark:text-white">TiendaReact</span>
          </div>

          <div className="flex gap-6 text-sm text-gray-500 dark:text-gray-400">
            <Link to="/productos" className="hover:text-primary-600 transition-colors">Productos</Link>
            <Link to="/login" className="hover:text-primary-600 transition-colors">Mi cuenta</Link>
          </div>

          <p className="text-sm text-gray-400 dark:text-gray-500">
            © 2024 TiendaReact. Hecho con ❤️ en React
          </p>
        </div>
      </div>
    </footer>
  );
};