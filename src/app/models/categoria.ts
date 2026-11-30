// Describe una categoría que recibimos del backend.
export interface Categoria {
  // Identificador de la categoría en la base de datos.
  id: number;

  // Nombre visible, por ejemplo: "Cementos".
  nombre: string;

  // Indica si la categoría está activa.
  activo: boolean;
}
