// src/types/apiTypes.ts

// --- Autenticación y Usuario ---
export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface AuthResponse {
  token: string;
  usuario: Usuario;
}

export interface Usuario {
  id_usuario: number;
  email: string;
  rol: "cliente" | "admin" | "tecnico";
  id_cliente?: number;
  id_empleado?: number;
}

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  password: string;
}

// --- Clientes ---
export interface Cliente {
  id_cliente: number;
  nombre: string;
  apellido: string;
  telefono?: string;
  correo: string;
  direccion?: string;
  foto_perfil?: string;
}

// --- Categorías ---
export interface Categoria {
  id_categoria: number;
  nombre: string;
  descripcion?: string;
  id_categoria_padre?: number;
}

// --- Productos/Items ---
export interface Item {
  id_item: number;
  id_categoria: number;
  nombre: string;
  descripcion?: string;
  precio: number;
  stock: number;
}

// --- Servicios ---
export interface Servicio {
  id_servicio: number;
  id_categoria: number;
  nombre: string;
  descripcion?: string;
  precio_base: number;
  duracion_estimada?: number;
}

// --- Pedidos ---
export interface Pedido {
  id_pedido: number;
  id_cliente: number;
  fecha_pedido: string;
  estado: string;
}

// --- Detalles del Pedido ---
export interface DetallePedido {
  id_detalle: number;
  id_pedido: number;
  id_item?: number;
  id_servicio?: number;
  cantidad: number;
  precio_unitario: number;
}

// --- Reseñas ---
export interface Resena {
  id_reseña: number;
  id_cliente: number;
  id_item?: number;
  id_servicio?: number;
  calificacion: number;
  comentario?: string;
  fecha_creacion: string;
}

// --- Vehículos ---
export interface Vehiculo {
  id_vehiculo: number;
  placa: string;
  modelo?: string;
  capacidad?: number;
}

// --- Citas ---
export interface Cita {
  id_cita: number;
  id_servicio: number;
  id_cliente: number;
  id_vehiculo?: number;
  estado: string;
  fecha_programada: string;
  notas?: string;
}

// --- Empleados ---
export interface Empleado {
  id_empleado: number;
  nombre: string;
  telefono?: string;
  rol: string;
}

// --- Asignaciones ---
export interface Asignacion {
  id_asignacion: number;
  id_cita: number;
  id_empleado: number;
  estado: string;
  calificacion?: number;
  notas?: string;
}

// --- Pagos ---
export interface Pago {
  id_pago: number;
  id_pedido: number;
  metodo_pago?: string;
  monto: number;
  fecha_pago: string;
  estado: string;
}

// --- Tracking ---
export interface Tracking {
  id_tracking: number;
  id_empleado: number;
  latitud: number;
  longitud: number;
  timestamp: string;
}

// --- Notificaciones ---
export interface Notificacion {
  id_notificacion: number;
  id_cliente: number;
  mensaje: string;
  tipo?: string;
  leido: boolean;
  fecha: string;
}

// --- Inventario ---
export interface Inventario {
  id_inventario: number;
  id_item: number;
  stock_actual: number;
  stock_minimo: number;
  fecha_actualizacion: string;
}

// --- Tipos para Admin y API ---
export interface AdminReservation {
  id: number;
  id_pedido: number;
  estado: string;
  fecha_pedido: string;
  cliente: Cliente;
}

export interface AdminClient {
  id: number;
  nombre: string;
  apellido: string;
  correo: string;
  telefono?: string;
  direccion?: string;
  totalOrders?: number;
}

export interface AdminStaff {
  id: number;
  nombre: string;
  telefono?: string;
  rol: string;
  completedJobs?: number;
  rating?: number;
  currentAssignmentId?: number;
}

export interface AdminService {
  id: number;
  nombre: string;
  descripcion?: string;
  precio_base: number;
  duracion_estimada?: number;
  bookings?: number;
}

export interface AdminProduct {
  id: number;
  nombre: string;
  descripcion?: string;
  precio: number;
  stock: number;
}

export interface AdminStats {
  totalClients: number;
  totalOrders: number;
  totalRevenue: number;
  totalServices: number;
  totalProducts: number;
}

export type ReservationStatus =
  | "pendiente"
  | "confirmada"
  | "cancelada"
  | "completada";

export interface CartItem {
  id: string;
  type: "product" | "service";
  name: string;
  price: number;
  image?: string;
  imageUrl?: string;
  quantity: number;
  selectedVariant?: string;
  addedAt: string;
}

export interface Service {
  id: string;
  name: string;
  category?: string;
  startingPrice: number;
  estimatedDuration?: string;
  description?: string;
  image?: string;
  rating?: number;
  reviews?: number;
  features?: string[];
}

export interface Product {
  id: string;
  name: string;
  category?: string;
  price: number;
  originalPrice?: number;
  description?: string;
  image?: string;
  badge?: string;
  rating?: number;
  reviews?: number;
  inStock?: boolean;
  features?: string[];
}

export interface PurchaseItem {
  id: number;
  id_pedido: number;
  fecha_pedido: string;
  estado: string;
  total: number;
  detalles: DetallePedido[];
}
