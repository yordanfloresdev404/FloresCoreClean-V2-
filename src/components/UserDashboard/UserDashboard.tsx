import React, { useState, useEffect } from "react";
import Button from "../Button";
// *** CORRECCIÓN: Importa User desde apiTypes ***
// Importa User desde el módulo correcto, por ejemplo:
// Ajusta la importación de CartItem según su ubicación real
// import type { PurchaseItem } from "../../types/apiTypes";
// Define PurchaseItem type here if not exported elsewhere
export type PurchaseItem = {
  id: string;
  date: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  status: string;
};
// Define CartItem type here if not available elsewhere
export type CartItem = {
  id: string;
  name: string;
  quantity: number;
  price: number;
  type: "product" | "service";
  selectedVariant?: string;
};
// Define User type here if not available elsewhere
export type User = {
  id: string;
  firstName: string;
  lastName: string;
  role: "admin" | "client";
  avatar?: string;
  // Add other fields as needed, but do NOT include password
};
import { createOrder, getUserPurchasesApi } from "../../services/api";
// QUITA cualquier importación de 'User' o tipos relacionados con órdenes desde mockData
// import { getOrderStatusColor, getOrderStatusText } from '../../utils/mockData'; // Mantenemos solo estos helpers si no los moviste
import "./UserDashboard.less";

export interface UserDashboardProps {
  user: User; // <-- Asegura que sea el User de apiTypes
  onLogout: () => void;
  onNavigation: (page: string, tab?: string) => void;
  currentTheme: string;
  onThemeChange: (theme: string) => void;
  cartItems?: CartItem[];
  onRemoveFromCart?: (
    itemId: string,
    type: "product" | "service",
    selectedVariant?: string
  ) => void;
  onUpdateCartQuantity?: (
    itemId: string,
    type: "product" | "service",
    quantity: number,
    selectedVariant?: string
  ) => void;
  onClearCart?: () => void;
  cartTotal?: number;
  cartItemCount?: number;
  initialTab?: "overview" | "orders" | "cart" | "profile" | "settings";
}

const UserDashboard: React.FC<UserDashboardProps> = ({
  user, // Ahora TypeScript sabe que este user NO tiene password
  onLogout,
  onNavigation,
  currentTheme,
  onThemeChange,
  cartItems = [],
  onRemoveFromCart,
  onUpdateCartQuantity,
  onClearCart,
  cartTotal = 0,
  cartItemCount = 0,
  initialTab = "overview",
}) => {
  const [activeTab, setActiveTab] = useState<
    "overview" | "orders" | "cart" | "profile" | "settings"
  >(initialTab);
  const [purchaseHistory, setPurchaseHistory] = useState<PurchaseItem[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [historyError, setHistoryError] = useState<string | null>(null);
  const [hasLoadedHistory, setHasLoadedHistory] = useState(false);

  const [isCheckingOut, setIsCheckingOut] = useState(false); // Estado de carga para el checkout
  const [checkoutError, setCheckoutError] = useState<string | null>(null); // Estado para errores de checkout

  const handleCheckout = async () => {
    if (!user || cartItems.length === 0 || isCheckingOut) {
      return;
    }

    setIsCheckingOut(true);
    setCheckoutError(null);

    try {
      const cartItemsWithAddedAt = cartItems.map(item => ({
        ...item,
        addedAt: (item as any).addedAt ?? new Date().toISOString()
      }));
      const orderConfirmation = await createOrder(user.id, cartItemsWithAddedAt);

      console.log("Order created:", orderConfirmation);

      alert("¡Pedido realizado con éxito!");
      if (onClearCart) {
        onClearCart();
      }
      setActiveTab("orders");
      setHasLoadedHistory(false);
    } catch (error) {
      const errorMsg =
        error instanceof Error ? error.message : "Error al procesar el pedido.";
      setCheckoutError(errorMsg);
      console.error("Checkout failed:", error);
      alert(`Error al realizar el pedido: ${errorMsg}`);
    } finally {
      setIsCheckingOut(false);
    }
  };

  const handleRequestService = () => onNavigation("services");
  const handleViewProducts = () => onNavigation("products");

  const renderOverview = () => /* ... JSX original ... */ <div />;
  const renderOrders = () => /* ... JSX original ... */ <div />;
  const renderProfile = () => /* ... JSX original ... */ <div />;
  const renderSettings = () => /* ... JSX original ... */ <div />;

  const renderCart = () => (
    <div className="dashboard__cart">
      <h3 className="dashboard__section-title">Mi Carrito de Compras</h3>

      {cartItems.length > 0 ? (
        <div className="dashboard__cart-content">
          <div className="dashboard__cart-actions">
            <Button
              variant="outline"
              onClick={() => onNavigation("products")}
              disabled={isCheckingOut}
            >
              Seguir Comprando
            </Button>
            {checkoutError && (
              <p style={{ color: "#dc3545", margin: "0", fontSize: "0.85rem" }}>
                Error: {checkoutError}
              </p>
            )}
            <Button
              variant="primary"
              onClick={handleCheckout}
              disabled={isCheckingOut || cartItems.length === 0}
            >
              {isCheckingOut
                ? "Procesando..."
                : `Proceder al Pago (S/. ${cartTotal.toFixed(2)})`}
            </Button>
          </div>
        </div>
      ) : (
        <div className="dashboard__empty-cart"></div>
      )}
    </div>
  );

  return (
    <div className="dashboard">
      <div className="dashboard__container">
        <div className="dashboard__sidebar">
          <div className="dashboard__user-info">
            <div className="dashboard__avatar">{user.avatar || "👤"}</div>
            <div>
              <h3 className="dashboard__user-name">
                {user.firstName} {user.lastName}
              </h3>
              <p className="dashboard__user-role">
                {user.role === "admin" ? "Administrador" : "Cliente"}
              </p>
            </div>
          </div>
          <nav className="dashboard__nav"></nav>
        </div>
        <div className="dashboard__content">
          {activeTab === "overview" && renderOverview()}
          {activeTab === "orders" && renderOrders()}
          {activeTab === "cart" && renderCart()}
          {activeTab === "profile" && renderProfile()}
          {activeTab === "settings" && renderSettings()}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
