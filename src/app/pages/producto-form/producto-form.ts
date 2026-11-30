// Component define la pantalla; inject obtiene servicios de Angular.
// OnInit permite ejecutar acciones al abrir la pantalla.
import { Component, inject, OnInit } from '@angular/core';

// FormsModule permite enlazar los campos HTML con las variables de TypeScript.
import { FormsModule } from '@angular/forms';

// ActivatedRoute lee el ID de la dirección.
// Router permite navegar a otra pantalla.
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

// HttpErrorResponse permite leer los errores que devuelve el backend.
import { HttpErrorResponse } from '@angular/common/http';

// Tipos de datos de categoría y producto.
import { Categoria } from '../../models/categoria';
import { Producto, ProductoRequest } from '../../models/producto';

// Servicio que se comunica con el backend.
import { CatalogoApi } from '../../services/catalogo-api';

// Configuración de la pantalla del formulario.
@Component({
  selector: 'app-producto-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './producto-form.html',
  styleUrl: './producto-form.css',
})

// Esta misma pantalla sirve para registrar y editar productos.
export class ProductoForm implements OnInit {
  // Obtiene el servicio que llama al backend.
  private readonly api = inject(CatalogoApi);

  // Permite leer el ID del producto desde la dirección.
  private readonly ruta = inject(ActivatedRoute);

  // Permite volver al catálogo después de guardar.
  private readonly router = inject(Router);

  // Lista de categorías activas para el selector del formulario.
  categorias: Categoria[] = [];

  // Datos que enviaremos al backend al crear o editar.
  producto: ProductoRequest = {
    categoriaId: 0,
    codigo: '',
    nombre: '',
    unidad: 'UNIDAD',
    precio: 0,
    stock: 0,
  };

  // Si tiene un número, el formulario está editando ese producto.
  // Si es null, el formulario está registrando uno nuevo.
  idProducto: number | null = null;

  // Mensaje para mostrar errores o problemas al guardar.
  mensaje = '';

  // Evita enviar el formulario varias veces mientras guarda.
  guardando = false;

  // Se ejecuta al abrir el formulario.
  ngOnInit(): void {
    // Carga las categorías activas para el selector.
    this.cargarCategorias();

    // Busca si la dirección contiene el ID de un producto.
    const id = this.ruta.snapshot.paramMap.get('id');

    // Si hay ID, carga el producto para editarlo.
    if (id !== null) {
      this.idProducto = Number(id);
      this.cargarProducto(this.idProducto);
    }
  }

  // Solicita al backend las categorías activas.
  cargarCategorias(): void {
    this.api.listarCategorias().subscribe({
      // Guarda las categorías recibidas.
      next: (datos) => {
        this.categorias = datos;
      },

      // Muestra un mensaje si no se pudieron cargar.
      error: () => {
        this.mensaje = 'No se pudieron cargar las categorías.';
      },
    });
  }

  // Solicita al backend los datos del producto que se va a editar.
  cargarProducto(id: number): void {
    this.api.obtenerProducto(id).subscribe({
      // Copia los datos recibidos a los campos del formulario.
      next: (datos: Producto) => {
        this.producto = {
          categoriaId: datos.categoriaId,
          codigo: datos.codigo,
          nombre: datos.nombre,
          unidad: datos.unidad,
          precio: datos.precio,
          stock: datos.stock,
        };
      },

      // Muestra el mensaje de error enviado por el backend, si existe.
      error: (error: HttpErrorResponse) => {
        this.mensaje = error.error?.mensaje ?? 'No se pudo cargar el producto.';
      },
    });
  }

  // Envía los datos del formulario para crear o editar.
  guardar(): void {
    // Limpia un posible mensaje anterior.
    this.mensaje = '';

    // Indica que la operación está en curso.
    this.guardando = true;

    // Convierte los valores numéricos del formulario antes de enviarlos.
    const datos: ProductoRequest = {
      ...this.producto,
      categoriaId: Number(this.producto.categoriaId),
      precio: Number(this.producto.precio),
      stock: Number(this.producto.stock),
    };

    // Si hay ID, actualiza; si no, crea un producto nuevo.
    const solicitud =
      this.idProducto === null
        ? this.api.crearProducto(datos)
        : this.api.actualizarProducto(this.idProducto, datos);

    // Espera la respuesta del backend.
    solicitud.subscribe({
      // Si se guardó correctamente, vuelve al catálogo.
      next: () => {
        this.guardando = false;
        this.router.navigateByUrl('/');
      },

      // Si el backend rechazó la operación, muestra su mensaje.
      error: (error: HttpErrorResponse) => {
        this.guardando = false;
        this.mensaje = error.error?.mensaje ?? 'No se pudo guardar el producto.';
      },
    });
  }
}
