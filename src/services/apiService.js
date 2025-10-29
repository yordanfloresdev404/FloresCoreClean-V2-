// Servicio base para llamadas a la API REST del backend
// Puedes cambiar la URL base según tu backend
const API_BASE_URL = "http://localhost:8080/api";

// Función genérica para manejar respuestas de la API
const handleResponse = async (response) => {
  // Verifica si la respuesta es exitosa
  if (!response.ok) {
    // Lanza error si la respuesta no es exitosa
    throw new Error(await response.text());
  }
  // Retorna el JSON de la respuesta
  return response.json();
};

// Servicio para clientes
export const clientesService = {
  // Obtiene todos los clientes
  getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/clientes`);
    return handleResponse(res);
  },
  // Obtiene un cliente por ID
  getById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/clientes/${id}`);
    return handleResponse(res);
  },
  // Crea un nuevo cliente
  create: async (data) => {
    const res = await fetch(`${API_BASE_URL}/clientes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Actualiza un cliente existente
  update: async (id, data) => {
    const res = await fetch(`${API_BASE_URL}/clientes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Elimina un cliente
  delete: async (id) => {
    const res = await fetch(`${API_BASE_URL}/clientes/${id}`, {
      method: "DELETE",
    });
    return handleResponse(res);
  },
};

// Servicio para categorías
export const categoriasService = {
  // Obtiene todas las categorías
  getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/categorias`);
    return handleResponse(res);
  },
  // Obtiene una categoría por ID
  getById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/categorias/${id}`);
    return handleResponse(res);
  },
  // Crea una nueva categoría
  create: async (data) => {
    const res = await fetch(`${API_BASE_URL}/categorias`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Actualiza una categoría existente
  update: async (id, data) => {
    const res = await fetch(`${API_BASE_URL}/categorias/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Elimina una categoría
  delete: async (id) => {
    const res = await fetch(`${API_BASE_URL}/categorias/${id}`, {
      method: "DELETE",
    });
    return handleResponse(res);
  },
};

// Servicio para items
export const itemsService = {
  // Obtiene todos los items
  getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/items`);
    return handleResponse(res);
  },
  // Obtiene un item por ID
  getById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/items/${id}`);
    return handleResponse(res);
  },
  // Crea un nuevo item
  create: async (data) => {
    const res = await fetch(`${API_BASE_URL}/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Actualiza un item existente
  update: async (id, data) => {
    const res = await fetch(`${API_BASE_URL}/items/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Elimina un item
  delete: async (id) => {
    const res = await fetch(`${API_BASE_URL}/items/${id}`, {
      method: "DELETE",
    });
    return handleResponse(res);
  },
};

// Servicio para servicios
export const serviciosService = {
  // Obtiene todos los servicios
  getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/servicios`);
    return handleResponse(res);
  },
  // Obtiene un servicio por ID
  getById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/servicios/${id}`);
    return handleResponse(res);
  },
  // Crea un nuevo servicio
  create: async (data) => {
    const res = await fetch(`${API_BASE_URL}/servicios`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Actualiza un servicio existente
  update: async (id, data) => {
    const res = await fetch(`${API_BASE_URL}/servicios/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Elimina un servicio
  delete: async (id) => {
    const res = await fetch(`${API_BASE_URL}/servicios/${id}`, {
      method: "DELETE",
    });
    return handleResponse(res);
  },
};

// Servicio para pedidos
export const pedidosService = {
  // Obtiene todos los pedidos
  getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/pedidos`);
    return handleResponse(res);
  },
  // Obtiene un pedido por ID
  getById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/pedidos/${id}`);
    return handleResponse(res);
  },
  // Crea un nuevo pedido
  create: async (data) => {
    const res = await fetch(`${API_BASE_URL}/pedidos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Actualiza un pedido existente
  update: async (id, data) => {
    const res = await fetch(`${API_BASE_URL}/pedidos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Elimina un pedido
  delete: async (id) => {
    const res = await fetch(`${API_BASE_URL}/pedidos/${id}`, {
      method: "DELETE",
    });
    return handleResponse(res);
  },
};

// Servicio para detalles de pedido
export const detallesPedidoService = {
  // Obtiene todos los detalles de pedido
  getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/detalles_pedido`);
    return handleResponse(res);
  },
  // Obtiene un detalle de pedido por ID
  getById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/detalles_pedido/${id}`);
    return handleResponse(res);
  },
  // Crea un nuevo detalle de pedido
  create: async (data) => {
    const res = await fetch(`${API_BASE_URL}/detalles_pedido`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Actualiza un detalle de pedido existente
  update: async (id, data) => {
    const res = await fetch(`${API_BASE_URL}/detalles_pedido/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Elimina un detalle de pedido
  delete: async (id) => {
    const res = await fetch(`${API_BASE_URL}/detalles_pedido/${id}`, {
      method: "DELETE",
    });
    return handleResponse(res);
  },
};

// Servicio para reseñas
export const resenasService = {
  // Obtiene todas las reseñas
  getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/resenas`);
    return handleResponse(res);
  },
  // Obtiene una reseña por ID
  getById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/resenas/${id}`);
    return handleResponse(res);
  },
  // Crea una nueva reseña
  create: async (data) => {
    const res = await fetch(`${API_BASE_URL}/resenas`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Actualiza una reseña existente
  update: async (id, data) => {
    const res = await fetch(`${API_BASE_URL}/resenas/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Elimina una reseña
  delete: async (id) => {
    const res = await fetch(`${API_BASE_URL}/resenas/${id}`, {
      method: "DELETE",
    });
    return handleResponse(res);
  },
};

// Servicio para vehículos
export const vehiculosService = {
  // Obtiene todos los vehículos
  getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/vehiculos`);
    return handleResponse(res);
  },
  // Obtiene un vehículo por ID
  getById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/vehiculos/${id}`);
    return handleResponse(res);
  },
  // Crea un nuevo vehículo
  create: async (data) => {
    const res = await fetch(`${API_BASE_URL}/vehiculos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Actualiza un vehículo existente
  update: async (id, data) => {
    const res = await fetch(`${API_BASE_URL}/vehiculos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Elimina un vehículo
  delete: async (id) => {
    const res = await fetch(`${API_BASE_URL}/vehiculos/${id}`, {
      method: "DELETE",
    });
    return handleResponse(res);
  },
};

// Servicio para citas
export const citasService = {
  // Obtiene todas las citas
  getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/citas`);
    return handleResponse(res);
  },
  // Obtiene una cita por ID
  getById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/citas/${id}`);
    return handleResponse(res);
  },
  // Crea una nueva cita
  create: async (data) => {
    const res = await fetch(`${API_BASE_URL}/citas`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Actualiza una cita existente
  update: async (id, data) => {
    const res = await fetch(`${API_BASE_URL}/citas/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Elimina una cita
  delete: async (id) => {
    const res = await fetch(`${API_BASE_URL}/citas/${id}`, {
      method: "DELETE",
    });
    return handleResponse(res);
  },
};

// Servicio para empleados
export const empleadosService = {
  // Obtiene todos los empleados
  getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/empleados`);
    return handleResponse(res);
  },
  // Obtiene un empleado por ID
  getById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/empleados/${id}`);
    return handleResponse(res);
  },
  // Crea un nuevo empleado
  create: async (data) => {
    const res = await fetch(`${API_BASE_URL}/empleados`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Actualiza un empleado existente
  update: async (id, data) => {
    const res = await fetch(`${API_BASE_URL}/empleados/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Elimina un empleado
  delete: async (id) => {
    const res = await fetch(`${API_BASE_URL}/empleados/${id}`, {
      method: "DELETE",
    });
    return handleResponse(res);
  },
};

// Servicio para asignaciones
export const asignacionesService = {
  // Obtiene todas las asignaciones
  getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/asignaciones`);
    return handleResponse(res);
  },
  // Obtiene una asignación por ID
  getById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/asignaciones/${id}`);
    return handleResponse(res);
  },
  // Crea una nueva asignación
  create: async (data) => {
    const res = await fetch(`${API_BASE_URL}/asignaciones`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Actualiza una asignación existente
  update: async (id, data) => {
    const res = await fetch(`${API_BASE_URL}/asignaciones/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Elimina una asignación
  delete: async (id) => {
    const res = await fetch(`${API_BASE_URL}/asignaciones/${id}`, {
      method: "DELETE",
    });
    return handleResponse(res);
  },
};

// Servicio para usuarios
export const usuariosService = {
  // Obtiene todos los usuarios
  getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/usuarios`);
    return handleResponse(res);
  },
  // Obtiene un usuario por ID
  getById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/usuarios/${id}`);
    return handleResponse(res);
  },
  // Crea un nuevo usuario
  create: async (data) => {
    const res = await fetch(`${API_BASE_URL}/usuarios`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Actualiza un usuario existente
  update: async (id, data) => {
    const res = await fetch(`${API_BASE_URL}/usuarios/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Elimina un usuario
  delete: async (id) => {
    const res = await fetch(`${API_BASE_URL}/usuarios/${id}`, {
      method: "DELETE",
    });
    return handleResponse(res);
  },
};

// Servicio para pagos
export const pagosService = {
  // Obtiene todos los pagos
  getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/pagos`);
    return handleResponse(res);
  },
  // Obtiene un pago por ID
  getById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/pagos/${id}`);
    return handleResponse(res);
  },
  // Crea un nuevo pago
  create: async (data) => {
    const res = await fetch(`${API_BASE_URL}/pagos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Actualiza un pago existente
  update: async (id, data) => {
    const res = await fetch(`${API_BASE_URL}/pagos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Elimina un pago
  delete: async (id) => {
    const res = await fetch(`${API_BASE_URL}/pagos/${id}`, {
      method: "DELETE",
    });
    return handleResponse(res);
  },
};

// Servicio para tracking
export const trackingService = {
  // Obtiene todos los trackings
  getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/tracking`);
    return handleResponse(res);
  },
  // Obtiene un tracking por ID
  getById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/tracking/${id}`);
    return handleResponse(res);
  },
  // Crea un nuevo tracking
  create: async (data) => {
    const res = await fetch(`${API_BASE_URL}/tracking`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Actualiza un tracking existente
  update: async (id, data) => {
    const res = await fetch(`${API_BASE_URL}/tracking/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Elimina un tracking
  delete: async (id) => {
    const res = await fetch(`${API_BASE_URL}/tracking/${id}`, {
      method: "DELETE",
    });
    return handleResponse(res);
  },
};

// Servicio para notificaciones
export const notificacionesService = {
  // Obtiene todas las notificaciones
  getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/notificaciones`);
    return handleResponse(res);
  },
  // Obtiene una notificación por ID
  getById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/notificaciones/${id}`);
    return handleResponse(res);
  },
  // Crea una nueva notificación
  create: async (data) => {
    const res = await fetch(`${API_BASE_URL}/notificaciones`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Actualiza una notificación existente
  update: async (id, data) => {
    const res = await fetch(`${API_BASE_URL}/notificaciones/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Elimina una notificación
  delete: async (id) => {
    const res = await fetch(`${API_BASE_URL}/notificaciones/${id}`, {
      method: "DELETE",
    });
    return handleResponse(res);
  },
};

// Servicio para inventario
export const inventarioService = {
  // Obtiene todo el inventario
  getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/inventario`);
    return handleResponse(res);
  },
  // Obtiene un inventario por ID
  getById: async (id) => {
    const res = await fetch(`${API_BASE_URL}/inventario/${id}`);
    return handleResponse(res);
  },
  // Crea un nuevo inventario
  create: async (data) => {
    const res = await fetch(`${API_BASE_URL}/inventario`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Actualiza un inventario existente
  update: async (id, data) => {
    const res = await fetch(`${API_BASE_URL}/inventario/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },
  // Elimina un inventario
  delete: async (id) => {
    const res = await fetch(`${API_BASE_URL}/inventario/${id}`, {
      method: "DELETE",
    });
    return handleResponse(res);
  },
};
