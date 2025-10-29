// src/services/api.ts

import type {
  LoginCredentials,
  AuthResponse,
  AdminReservation, // <-- Agregado para resolver el error
  PurchaseItem, // Eliminar o comentar si no existe en apiTypes
  AdminClient, // <-- Agregado para resolver el error "No se encuentra el nombre 'AdminClient'"
  AdminStaff, // <-- Agregado para resolver el error "No se encuentra el nombre 'AdminStaff'"
  AdminService, // <-- Agregado para resolver el error "No se encuentra el nombre 'AdminService'"
  AdminProduct, // <-- Agregado para resolver el error "No se encuentra el nombre 'AdminProduct'"
  AdminStats, // Eliminado porque no está exportado en apiTypes
  ReservationStatus, // <-- Eliminado porque no está exportado en apiTypes
  CartItem, // <-- Agregado para resolver el error
  Service, // <-- Agregado para resolver el error "No se encuentra el nombre 'Service'"
  Product, // <-- Agregado para resolver el error "No se encuentra el nombre 'Product'"
} from "../types/apiTypes";

const API_BASE_URL = "http://localhost:8080/api";

/**
 * Obtiene el token de autenticación desde localStorage.
 */
const getAuthToken = (): string | null => {
  return localStorage.getItem("authToken");
};

// --- Funciones CRUD/Update para Reservas (Admin) ---

/**
 * Actualiza el estado de una reserva existente en el backend. (Requiere Autenticación)
 * @param reservationId - El ID de la reserva a actualizar.
 * @param status - El nuevo estado para la reserva.
 * @returns Una promesa que resuelve a la reserva actualizada.
 */
export const updateAdminReservationStatus = async (
  reservationId: string,
  status: string // Cambiado a string porque ReservationStatus no está exportado
): Promise<AdminReservation> => {
  const data = await fetchApi(`/admin/reservations/${reservationId}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status: status }),
  });
  if (!data)
    throw new Error(
      "La actualización del estado de la reserva no devolvió datos."
    );
  return data as AdminReservation;
};

// --- Funciones CRUD para Staff (Admin) ---

/**
 * Crea un nuevo miembro del staff en el backend. (Requiere Autenticación)
 * @param staffData - Objeto con los datos del nuevo miembro (sin ID).
 * @returns Una promesa que resuelve al objeto AdminStaff creado.
 */
export const createAdminStaff = async (
  staffData: Omit<
    AdminStaff,
    "id" | "completedJobs" | "rating" | "currentAssignmentId"
  >
): Promise<AdminStaff> => {
  const data = await fetchApi("/admin/staff", {
    method: "POST",
    body: JSON.stringify(staffData),
  });
  if (!data)
    throw new Error("La creación del miembro del staff no devolvió datos.");
  return data as AdminStaff;
};

/**
 * Actualiza un miembro del staff existente en el backend. (Requiere Autenticación)
 * @param staffId - El ID del miembro a actualizar.
 * @param staffData - Objeto con los datos actualizados.
 * @returns Una promesa que resuelve al objeto AdminStaff actualizado.
 */
export const updateAdminStaff = async (
  staffId: string,
  staffData: Partial<Omit<AdminStaff, "id">>
): Promise<AdminStaff> => {
  const data = await fetchApi(`/admin/staff/${staffId}`, {
    method: "PUT",
    body: JSON.stringify(staffData),
  });
  if (!data)
    throw new Error(
      "La actualización del miembro del staff no devolvió datos."
    );
  return data as AdminStaff;
};

/**
 * Elimina un miembro del staff del backend. (Requiere Autenticación)
 * @param staffId - El ID del miembro a eliminar.
 * @returns Una promesa que resuelve cuando se completa.
 */
export const deleteAdminStaff = async (
  staffId: string
): Promise<null | { message: string }> => {
  const data = await fetchApi(`/admin/staff/${staffId}`, {
    method: "DELETE",
  });
  return data as null | { message: string };
};

/**
 * Crea un nuevo cliente en el backend. (Requiere Autenticación)
 * @param clientData - Objeto con los datos del nuevo cliente (sin ID).
 * @returns Una promesa que resuelve al objeto AdminClient creado.
 */
export const createAdminClient = async (
  clientData: Omit<AdminClient, "id" | "totalOrders">
): Promise<AdminClient> => {
  const data = await fetchApi("/admin/clients", {
    method: "POST",
    body: JSON.stringify(clientData),
  });
  if (!data) throw new Error("La creación del cliente no devolvió datos.");
  return data as AdminClient;
};

/**
 * Actualiza un cliente existente en el backend. (Requiere Autenticación)
 * @param clientId - El ID del cliente a actualizar.
 * @param clientData - Objeto con los datos actualizados.
 * @returns Una promesa que resuelve al objeto AdminClient actualizado.
 */
export const updateAdminClient = async (
  clientId: string,
  clientData: Partial<Omit<AdminClient, "id" | "totalOrders">>
): Promise<AdminClient> => {
  const data = await fetchApi(`/admin/clients/${clientId}`, {
    method: "PUT",
    body: JSON.stringify(clientData),
  });
  if (!data) throw new Error("La actualización del cliente no devolvió datos.");
  return data as AdminClient;
};

/**
 * Elimina un cliente del backend. (Requiere Autenticación)
 * @param clientId - El ID del cliente a eliminar.
 * @returns Una promesa que resuelve cuando se completa.
 */
export const deleteAdminClient = async (
  clientId: string
): Promise<null | { message: string }> => {
  const data = await fetchApi(`/admin/clients/${clientId}`, {
    method: "DELETE",
  });
  return data as null | { message: string };
};

/**
 * Función genérica para realizar peticiones fetch.
 * Añade automáticamente el token de autenticación si está disponible y es requerido.
 */
const fetchApi = async (
  endpoint: string,
  options: RequestInit = {},
  requiresAuth: boolean = true
) => {
  const token = getAuthToken();
  const headers = new Headers(options.headers);

  if (!(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  if (requiresAuth) {
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    } else {
      console.error(
        "Error: Token de autenticación no encontrado para petición protegida a",
        endpoint
      );
      throw new Error("No estás autenticado.");
    }
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: headers,
    });

    if (!response.ok) {
      let errorData = {
        message: `Error ${response.status}: ${response.statusText}`,
      };
      try {
        const backendError = await response.json();
        errorData.message =
          backendError.message || backendError.error || errorData.message;
      } catch (e) {}

      console.error("API Error Response:", response.status, errorData);

      if (response.status === 401 || response.status === 403) {
        throw new Error(
          errorData.message || "Acceso no autorizado o prohibido."
        );
      }
      throw new Error(errorData.message);
    }

    if (
      response.status === 204 ||
      response.headers.get("Content-Length") === "0"
    ) {
      return null;
    }

    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      return await response.json();
    } else {
      console.warn(`Respuesta no es JSON desde ${endpoint}:`, contentType);
      return await response.text();
    }
  } catch (error) {
    console.error("Error fetching API:", endpoint, error);
    if (error instanceof Error) {
      throw error;
    } else {
      throw new Error("Error de red o desconocido al conectar con la API.");
    }
  }
};

// --- Funciones Específicas ---

/**
 * Obtiene la lista completa de productos. (No requiere autenticación)
 */
export const getProducts = async (): Promise<Product[]> => {
  const data = await fetchApi("/products", {}, false);
  return (data as Product[] | null) || [];
};

/**
 * Obtiene la lista completa de servicios. (No requiere autenticación)
 */
export const getServices = async (): Promise<Service[]> => {
  const data = await fetchApi("/services", {}, false);
  return (data as Service[] | null) || [];
};

/**
 * Envía las credenciales de login. (No requiere autenticación)
 */
export async function loginUser(credentials: LoginCredentials) {
  const res = await fetch("http://localhost:8080/api/usuarios/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: credentials.email,
      password: credentials.password,
    }),
    credentials: "include",
  });

  if (!res.ok) {
    const errorText = await res.text();
    console.error("Error de login:", res.status, errorText);
    throw new Error(errorText || `Error ${res.status}`);
  }

  return res.json();
}

/**
 * Ejemplo de función de registro para el componente Login
 */
export async function registerUser(data: {
  nombre: string;
  apellido: string;
  correo: string;
  telefono: string;
  direccion: string;
  contraseña: string;
}) {
  // data: { nombre, apellido, correo, telefono, direccion, contraseña }
  const res = await fetch("http://localhost:8080/api/usuarios", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const errorText = await res.text();
    console.error("Error de registro:", res.status, errorText);
    throw new Error(errorText || `Error ${res.status}`);
  }
  return res.json(); // Retorna el usuario creado o mensaje
}

/**
 * Obtiene el historial de compras/órdenes de un usuario específico. (Requiere autenticación)
 * @param userId - El ID del usuario cuyo historial se quiere obtener.
 */
export const getUserPurchasesApi = async (userId: string): Promise<any[]> => {
  const data = await fetchApi(`/users/${userId}/purchases`);
  return (data as any[] | null) || [];
};

/**
 * Obtiene todas las reservas (para Admin).
 */
export const getAdminReservations = async (): Promise<AdminReservation[]> => {
  const data = await fetchApi("/admin/reservations");
  return (data as AdminReservation[] | null) || [];
};

/**
 * Obtiene todos los clientes (para Admin).
 */
export const getAdminClients = async (): Promise<AdminClient[]> => {
  const data = await fetchApi("/admin/clients");
  return (data as AdminClient[] | null) || [];
};

/**
 * Obtiene todo el personal/staff (para Admin).
 */
export const getAdminStaff = async (): Promise<AdminStaff[]> => {
  const data = await fetchApi("/admin/staff");
  return (data as AdminStaff[] | null) || [];
};

/**
 * Obtiene todos los servicios (vista Admin).
 */
export const getAdminServicesApi = async (): Promise<AdminService[]> => {
  const data = await fetchApi("/admin/services");
  return (data as AdminService[] | null) || [];
};

/**
 * Obtiene todos los productos (vista Admin).
 */
export const getAdminProductsApi = async (): Promise<AdminProduct[]> => {
  const data = await fetchApi("/admin/products");
  return (data as AdminProduct[] | null) || [];
};

/**
 * Obtiene las estadísticas generales para el dashboard Admin.
 */
export const getAdminStatsApi = async (): Promise<AdminStats> => {
  const data = await fetchApi("/admin/stats");
  if (!data) throw new Error("No se recibieron estadísticas.");
  return data as AdminStats;
};

/**
 * Crea un nuevo servicio en el backend. (Requiere Autenticación)
 * @param serviceData - Objeto con los datos del nuevo servicio (sin ID).
 * @returns Una promesa que resuelve al objeto AdminService creado (con ID asignado por el backend).
 */
export const createAdminService = async (
  serviceData: Omit<AdminService, "id" | "bookings">
): Promise<AdminService> => {
  const data = await fetchApi("/admin/services", {
    method: "POST",
    body: JSON.stringify(serviceData),
  });
  if (!data) throw new Error("La creación del servicio no devolvió datos.");
  return data as AdminService;
};

/**
 * Actualiza un servicio existente en el backend. (Requiere Autenticación)
 * @param serviceId - El ID del servicio a actualizar.
 * @param serviceData - Objeto con los datos actualizados del servicio.
 * @returns Una promesa que resuelve al objeto AdminService actualizado.
 */
export const updateAdminService = async (
  serviceId: string,
  serviceData: Partial<Omit<AdminService, "id">>
): Promise<AdminService> => {
  const data = await fetchApi(`/admin/services/${serviceId}`, {
    method: "PUT",
    body: JSON.stringify(serviceData),
  });
  if (!data)
    throw new Error("La actualización del servicio no devolvió datos.");
  return data as AdminService;
};

/**
 * Elimina un servicio del backend. (Requiere Autenticación)
 * @param serviceId - El ID del servicio a eliminar.
 * @returns Una promesa que resuelve (posiblemente a null o a un mensaje de éxito) cuando se completa.
 */
export const deleteAdminService = async (
  serviceId: string
): Promise<null | { message: string }> => {
  const data = await fetchApi(`/admin/services/${serviceId}`, {
    method: "DELETE",
  });
  return data as null | { message: string };
};

/**
 * Crea un nuevo producto en el backend. (Requiere Autenticación)
 * @param productData - Objeto con los datos del nuevo producto (sin ID).
 * @returns Una promesa que resuelve al objeto AdminProduct creado.
 */
export const createAdminProduct = async (
  productData: Omit<AdminProduct, "id">
): Promise<AdminProduct> => {
  const data = await fetchApi("/admin/products", {
    method: "POST",
    body: JSON.stringify(productData),
  });
  if (!data) throw new Error("La creación del producto no devolvió datos.");
  return data as AdminProduct;
};

/**
 * Actualiza un producto existente en el backend. (Requiere Autenticación)
 * @param productId - El ID del producto a actualizar.
 * @param productData - Objeto con los datos actualizados.
 * @returns Una promesa que resuelve al objeto AdminProduct actualizado.
 */
export const updateAdminProduct = async (
  productId: string,
  productData: Partial<Omit<AdminProduct, "id">>
): Promise<AdminProduct> => {
  const data = await fetchApi(`/admin/products/${productId}`, {
    method: "PUT",
    body: JSON.stringify(productData),
  });
  if (!data)
    throw new Error("La actualización del producto no devolvió datos.");
  return data as AdminProduct;
};

/**
 * Elimina un producto del backend. (Requiere Autenticación)
 * @param productId - El ID del producto a eliminar.
 * @returns Una promesa que resuelve cuando se completa.
 */
export const deleteAdminProduct = async (
  productId: string
): Promise<null | { message: string }> => {
  const data = await fetchApi(`/admin/products/${productId}`, {
    method: "DELETE",
  });
  return data as null | { message: string };
};

export const createOrder = async (
  userId: string,
  items: CartItem[],
  additionalInfo?: { address?: string; notes?: string }
): Promise<any | { orderId: string; message: string }> => {
  const orderPayload = {
    userId: userId,
    items: items.map((item) => ({
      itemId: item.id,
      itemType: item.type,
      quantity: item.quantity,
      priceAtPurchase: item.price,
      variant: item.selectedVariant,
    })),
    ...additionalInfo,
  };

  const data = await fetchApi("/orders", {
    method: "POST",
    body: JSON.stringify(orderPayload),
  });

  if (!data) throw new Error("La creación de la orden no devolvió datos.");
  return data as any | { orderId: string; message: string };
};

export { fetchApi };

// Centraliza las llamadas a la API del backend
// Importa y re-exporta los servicios definidos en apiService.js si existen
// Aquí se definen funciones específicas para login y registro según la BD

// --- CLIENTES ---
export async function getClientes() {
  const res = await fetch("http://localhost:8080/api/clientes");
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// --- SERVICIOS ---
export async function getLegacyServices() {
  const res = await fetch("http://localhost:8080/api/servicios");
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// --- PRODUCTOS/ITEMS ---
export async function getItems() {
  const res = await fetch("http://localhost:8080/api/items");
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Puedes agregar más funciones específicas aquí según lo requiera el frontend
// Ejemplo: getCategorias, getPedidos, etc.
