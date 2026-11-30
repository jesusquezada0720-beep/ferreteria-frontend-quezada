// Describe un producto recibido del backend.
export interface Producto {
  // Identificador del producto en la base de datos.
  id: number;

  // Identificador de la categoría a la que pertenece.
  categoriaId: number;

  // Nombre de la categoría, que el backend incluye en la respuesta.
  categoriaNombre: string;

  // Código único del producto, por ejemplo: "CEM-SOL".
  codigo: string;

  // Nombre descriptivo del producto.
  nombre: string;

  // Forma de venta: BOLSA, UNIDAD, KILO o GALON.
  unidad: string;

  // Precio del producto.
  precio: number;

  // Cantidad disponible.
  stock: number;

  // Indica si el producto sigue activo.
  activo: boolean;
}

// Describe los datos que enviaremos al backend al crear o editar.
export interface ProductoRequest {
  // Categoría seleccionada para el producto.
  categoriaId: number;

  // Código único del producto.
  codigo: string;

  // Nombre del producto.
  nombre: string;

  // Unidad de venta.
  unidad: string;

  // Precio.
  precio: number;

  // Stock inicial o actualizado.
  stock: number;
}
