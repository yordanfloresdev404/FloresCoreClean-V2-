import React, { useState, useEffect } from "react";
import Button from "../Button";
import { getProducts } from "../../services/api";
// import type { Product as ApiProductType } from "../../types/apiTypes"; // Importa el tipo de API
// import type { ApiProductType } from "../../types/apiTypes"; // Asegúrate de que 'ApiProductType' esté exportado en apiTypes
// import type { Product as ApiProductType } from "../../types/apiTypes"; // Usa el tipo 'Product' si ese es el exportado

// Si no existe el tipo en apiTypes, define el tipo aquí para los productos de la API:
type ApiProductType = {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  description: string;
  features: string[];
  imageUrl?: string;
  image?: string;
  badge?: string;
  inStock: boolean;
  rating?: number;
  reviews?: number;
  onSale?: boolean;
};
import "./Products.less";

// *** CORRECCIÓN AQUÍ: Añadir 'export' ***
export interface Product {
  // Esta es la interfaz que USA el componente internamente
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  description: string;
  features: string[];
  imageUrl?: string; // Usamos imageUrl consistentemente
  image?: string; // Mantenemos por si acaso
  badge?: string;
  inStock: boolean;
  rating?: number;
  reviews?: number;
  onSale?: boolean;
}

export interface ProductsProps {
  className?: string;
  // Ajusta onAddToCart para usar la interfaz Product definida aquí o la de apiTypes si son idénticas
  onAddToCart?: (
    item: Omit<
      Product,
      | "quantity"
      | "addedAt"
      | "inStock"
      | "rating"
      | "reviews"
      | "features"
      | "description"
      | "category"
    > & { type: "product" }
  ) => void;
}

// Categorías (sin cambios)
const productCategories = [
  /* ... */
];

export const Products: React.FC<ProductsProps> = ({
  className = "",
  onAddToCart,
}) => {
  // Estado para la lista de productos
  const [products, setProducts] = useState<ApiProductType[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Carga los productos desde el backend al montar el componente
  useEffect(() => {
    setLoading(true);
    getProducts()
      .then((data) =>
        setProducts(
          data.map((product: any) => ({
            ...product,
            category: product.category ?? "", // Ensure category is always a string
          }))
        )
      )
      .catch((err) =>
        setError(
          err instanceof Error ? err.message : "Error al cargar productos"
        )
      )
      .finally(() => setLoading(false));
  }, []);

  // --- RENDERIZADO DEL COMPONENTE ---
  return (
    <div className={`products ${className}`}>
      <div className="products__container">
        {/* Header */}
        <div className="products__header">{/* ... */}</div>
        <div className="products__layout">
          {/* Sidebar */}
          <aside className="products__sidebar">
            {/* ... (Contadores usan products.length o products.filter(...).length) ... */}
          </aside>
          {/* Main Content */}
          <main className="products__main">
            {/* Top Bar */}
            <div className="products__top-bar">{/* ... */}</div>
            {/* Renderizado condicional */}
            {loading && <div>Cargando...</div>}
            {error && <div style={{ color: "red" }}>Error: {error}</div>}
            {!loading && !error && (
              <>
                {/* Grid (mapea sobre products) */}
                <div className="products__grid">
                  {products.map((product) => (
                    <div key={product.id} className="products__card">
                      {/* ... JSX del Card usando 'product' ... */}
                      {/* Asegúrate de usar product.imageUrl o product.image según lo necesites */}
                      <div className="products__card-header">
                        <div className="products__image">
                          {product.imageUrl ? (
                            <img src={product.imageUrl} /*...*/ />
                          ) : (
                            product.image || "📦"
                          )}
                        </div>
                        {/* ... */}
                      </div>
                      {/* ... */}
                      <div className="products__actions">
                        <Button
                          onClick={() =>
                            onAddToCart &&
                            onAddToCart({
                              id: product.id,
                              type: "product",
                              name: product.name,
                              price: product.price,
                              image: product.image,
                              imageUrl: product.imageUrl,
                            })
                          }
                          disabled={!product.inStock}
                        >
                          {product.inStock ? "Añadir" : "Agotado"}
                        </Button>
                        {/* ... */}
                      </div>
                      {/* ... */}
                    </div>
                  ))}
                </div>
                {/* Paginación */}
                {/* Estado Vacío */}
                {products.length === 0 && (
                  <div className="products__empty-state">{/* ... */}</div>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

// Exporta el componente como default y también nombrado si es necesario
// La interfaz Product ya está exportada arriba
export default Products;
