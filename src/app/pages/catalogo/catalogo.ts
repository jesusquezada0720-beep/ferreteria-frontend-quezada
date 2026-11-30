// Component permite crear una pantalla de Angular.
// inject permite pedirle a Angular el servicio que comunica con el backend.
// OnInit sirve para cargar datos cuando se abre esta pantalla.
import { Component, inject, OnInit } from '@angular/core';

// RouterLink permite que el botón "Registrar producto" navegue al formulario.
import { RouterLink } from '@angular/router';

// Tipos de datos que recibimos del backend.
import { Categoria } from '../../models/categoria';
import { Producto } from '../../models/producto';

// Servicio que hace las llamadas al backend.
import { CatalogoApi } from '../../services/catalogo-api';

// Configuración de esta pantalla.
@Component({
  // Nombre que Angular usa para identificar esta pantalla.
  selector: 'app-catalogo',

  // Herramientas de Angular que usará el HTML de esta pantalla.
  imports: [RouterLink],

  // Archivo que contiene el contenido visual de la pantalla.
  templateUrl: './catalogo.html',

  // Archivo que contiene los estilos de esta pantalla.
  styleUrl: './catalogo.css',
})

// Clase que contiene los datos y acciones del catálogo.
export class Catalogo implements OnInit {
  // Obtiene el servicio que se conecta con el backend.
  private readonly catalogoApi = inject(CatalogoApi);

  // Aquí guardaremos las categorías que envíe el backend.
  categorias: Categoria[] = [];

  // Aquí guardaremos los productos que envíe el backend.
  productos: Producto[] = [];

  // Guarda el ID de la categoría elegida; undefined significa "todas".
  categoriaId: number | undefined = undefined;

  // Umbral usado al solicitar productos con stock bajo.
  minimo = 10;

  // Aquí guardaremos un mensaje si falla una llamada al backend.
  error = '';

  // Angular ejecuta esto cuando abre la pantalla.
  ngOnInit(): void {
    // Carga las categorías para llenar el filtro.
    this.cargarCategorias();

    // Carga la lista inicial de productos.
    this.cargarProductos();
  }

  // Pide al backend la lista de categorías activas.
  cargarCategorias(): void {
    this.catalogoApi.listarCategorias().subscribe({
      // Si la llamada funciona, guarda las categorías recibidas.
      next: (datos) => {
        this.categorias = datos;
      },

      // Si falla, muestra un mensaje en la pantalla.
      error: () => {
        this.error = 'No se pudieron cargar las categorías.';
      },
    });
  }

  // Pide al backend todos los productos o los de una categoría.
  cargarProductos(): void {
    // Borra un error anterior antes de volver a consultar.
    this.error = '';

    // Envía el ID elegido; si no hay uno, pide todos los productos.
    this.catalogoApi.listarProductos(this.categoriaId).subscribe({
      // Guarda los productos recibidos del backend.
      next: (datos) => {
        this.productos = datos;
      },

      // Muestra un mensaje si el backend no responde.
      error: () => {
        this.error = 'No se pudieron cargar los productos.';
      },
    });
  }

  // Se ejecuta cuando el usuario cambia la categoría del filtro.
  filtrarCategoria(event: Event): void {
    // Lee el valor seleccionado en la lista desplegable.
    const valor = (event.target as HTMLSelectElement).value;

    // Convierte el ID de texto a número; vacío significa mostrar todos.
    this.categoriaId = valor === '' ? undefined : Number(valor);

    // Vuelve a consultar al backend con el filtro elegido.
    this.cargarProductos();
  }

  // Pide al backend solo los productos cuyo stock sea menor que el mínimo.
  cargarStockBajo(): void {
    // Borra cualquier categoría seleccionada para mostrar el stock bajo general.
    this.categoriaId = undefined;

    // Borra un error anterior.
    this.error = '';

    // Solicita productos con stock menor que el mínimo, que aquí es 10.
    this.catalogoApi.listarStockBajo(this.minimo).subscribe({
      // Guarda los productos con stock bajo.
      next: (datos) => {
        this.productos = datos;
      },

      // Muestra el mensaje si la consulta falla.
      error: () => {
        this.error = 'No se pudo consultar el stock bajo.';
      },
    });
  }
}
