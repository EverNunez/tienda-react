import { ProductCard } from "../components/product/ProductCard";
import { ProductFilters } from "../components/product/ProductFilters";
import { Spinner } from "../components/ui/Spinner";
import { useProducts } from "../hooks/useProducts";
import { PackageX } from "lucide-react";

export const ProductsPage = () => {
  const {
    products,
    loading,
    error,
    search,
    setSearch,
    category,
    setCategory,
    sortBy,
    setSortBy,
    categories,
    totalCount,
  } = useProducts();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white">
          Catálogo de Productos
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Encuentra lo que buscas entre nuestra selección
        </p>
      </div>

      <ProductFilters
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sortBy={sortBy}
        setSortBy={setSortBy}
        categories={categories}
        totalCount={totalCount}
      />

      <div className="mt-8">
        {/* Loading State */}
        {loading && <Spinner className="py-20" size="lg" />}

        {/* Error State */}
        {error && !loading && (
          <div className="text-center py-20">
            <p className="text-red-500 font-medium">{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && products.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
            <PackageX className="w-16 h-16 text-gray-300 dark:text-gray-600" />
            <div>
              <p className="font-medium text-gray-600 dark:text-gray-400 text-lg">
                No encontramos productos
              </p>
              <p className="text-gray-400 dark:text-gray-500 mt-1">
                Intenta con otra búsqueda o categoría
              </p>
            </div>
          </div>
        )}

        {/* Products Grid */}
        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};