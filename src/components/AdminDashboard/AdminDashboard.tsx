import React, { useState, useEffect, type FormEvent } from "react";
import Button from "../Button";
// Define User type locally if not exported from apiTypes
type User = {
  id: string;
  name: string;
  email: string;
  // Add other fields as needed
};
// import type { AdminReservation } from "../../types/apiTypes"; // Eliminado porque no existe en apiTypes

// Import AdminClient type from apiTypes for consistency
import type { AdminClient } from "../../types/apiTypes";

// Define AdminStaff type locally
type AdminStaff = {
  id: string;
  name: string;
  email: string;
  // Add other fields as needed
};

// Import AdminReservation type from apiTypes for consistency
import type { AdminReservation } from "../../types/apiTypes";
// Elimina la importación de AdminProduct porque el módulo no existe
// import type { AdminProduct } from "../../types/productTypes";
// Importa los servicios del backend desde el archivo centralizado 'api'
import {
  getAdminReservations,
  getAdminClients,
  getAdminStaff,
  getAdminServicesApi,
  getAdminProductsApi,
  getAdminStatsApi,
  createAdminService,
  updateAdminService,
  deleteAdminService,
  createAdminStaff,
  updateAdminStaff,
  deleteAdminStaff,
  createAdminClient,
  updateAdminClient,
  deleteAdminClient,
  createAdminProduct,
  updateAdminProduct,
  deleteAdminProduct,
  updateAdminReservationStatus,
} from "../../services/api";

import "./AdminDashboard.less";

// Interfaz de Props (sin cambios)
export interface AdminDashboardProps {
  user: User;
  onLogout: () => void;
  onNavigation: (page: string, tab?: string) => void;
  currentTheme: string;
  onThemeChange: (theme: string) => void;
  initialTab?:
    | "dashboard"
    | "reservations"
    | "clients"
    | "staff"
    | "services"
    | "products"
    | "reports"
    | "settings";
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({
  user,
  onLogout,
  onNavigation,
  currentTheme,
  onThemeChange,
  initialTab = "dashboard",
}) => {
  // Hooks de estado deben estar dentro del componente
  const [activeTab, setActiveTab] = useState(initialTab);
  const [showServiceModal, setShowServiceModal] = useState(false);
  // Elimina estados relacionados con servicios porque AdminService no existe
  // const [showServiceModal, setShowServiceModal] = useState(false);
  // const [editingService, setEditingService] = useState<AdminService | null>(null);
  // const [showProductModal, setShowProductModal] = useState(false);
  // const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);
  const [showStaffModal, setShowStaffModal] = useState(false);
  const [editingStaff, setEditingStaff] = useState<AdminStaff | null>(null);
  // const [editingStaff, setEditingStaff] = useState<AdminStaff | null>(null);
  const [editingClient, setEditingClient] = useState<AdminClient | null>(null);

  // Estados para datos de API (verificados)
  // Usa 'any' temporalmente hasta definir el tipo correcto para stats
  const [stats, setStats] = useState<any>(null);
  const [reservations, setReservations] = useState<AdminReservation[]>([]);
  const [clients, setClients] = useState<AdminClient[]>([]);
  const [staff, setStaff] = useState<AdminStaff[]>([]);
  // const [staff, setStaff] = useState<AdminStaff[]>([]);
  // const [products, setProducts] = useState<AdminProduct[]>([]);
  // Elimina estado de servicios porque AdminService no existe
  // const [services, setServices] = useState<AdminService[]>([]);
  // Elimina estado de productos porque AdminProduct no existe
  // const [products, setProducts] = useState<AdminProduct[]>([]);
  const [loadedTabs, setLoadedTabs] = useState<Record<string, boolean>>({});
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>(
    {}
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  // Dummy setErrorStates implementation for error state management
  const [errorStates, setErrorStates] = useState<Record<string, string | null>>(
    {}
  );

  const handleNewStaff = () => {
    // Implement staff modal logic here if needed
  };

  const handleNewClient = () => {
    setEditingClient(null);
    setModalError(null);
    // setShowClientModal(true); // Uncomment and implement if modal logic exists
  };

  const handleEditClient = (client: AdminClient) => {
    setEditingClient(client);
    setModalError(null);
    // setShowClientModal(true); // Uncomment and implement if modal logic exists
  };

  const handleCloseClientModal = () => {
    // setShowClientModal(false); // Uncomment and implement if modal logic exists
    setEditingClient(null);
    setModalError(null);
  };

  const loadTabData = async (tab: typeof activeTab) => {
    if (loadedTabs[tab] || loadingStates[tab]) return;
    setLoadingStates((prev) => ({ ...prev, [tab]: true }));
    setErrorStates((prev) => ({ ...prev, [tab]: null }));
    try {
      let data;
      switch (tab) {
        case "dashboard":
          data = await getAdminStatsApi();
          setStats(data);
          break;
        case "reservations":
          data = await getAdminReservations();
          setReservations(data);
          break;
        case "clients":
          data = await getAdminClients();
          setClients(data);
          break;
        case "staff":
          // Staff loading logic here if AdminStaff exists
          break;
        case "services":
          // Services loading logic here if AdminService exists
          break;
        case "products":
          // Products loading logic here if AdminProduct exists
          break;
        case "settings":
          break; // No requiere carga inicial
      }
      setLoadedTabs((prev) => ({ ...prev, [tab]: true }));
    } catch (error) {
      setErrorStates((prev) => ({
        ...prev,
        [tab]: error instanceof Error ? error.message : "Error desconocido",
      }));
      console.error(`Error loading data for tab ${tab}:`, error);
    } finally {
      setLoadingStates((prev) => ({ ...prev, [tab]: false }));
    }
  };

  useEffect(() => {
    loadTabData(activeTab);
  }, [activeTab]);

  return (
    <div className="admin-dashboard">{/* Render modals y secciones */}</div>
  );
};

export default AdminDashboard;
