// Service permite que Angular comparta este servicio con la aplicación.
// inject sirve para pedirle a Angular el cliente HTTP.
import { inject, Service } from '@angular/core';

// HttpClient hace las llamadas HTTP; HttpParams agrega filtros a la URL.
import { HttpClient, HttpParams } from '@angular/common/http';

// Observable representa una respuesta que llegará del backend.
import { Observable } from 'rxjs';

// Tipos de datos que recibimos del backend.
import { Categoria } from '../models/categoria';
import { Producto, ProductoRequest } from '../models/producto';

// Servicio central para comunicarnos con las rutas del backend.
@Service()
export class CatalogoApi {
  // Dirección base de la API Spring Boot.
  private readonly apiUrl = 'http://localhost:8080/api/v1';

  // Cliente que usaremos para enviar las solicitudes HTTP.
  private readonly http = inject(HttpClient);

  // GET /categorias: trae las categorías activas.
  listarCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(`${this.apiUrl}/categorias`);
  }

  // GET /productos: trae todos los productos.
  // Si recibe categoriaId, agrega el filtro ?categoriaId=...
  listarProductos(categoriaId?: number): Observable<Producto[]> {
    const params =
      categoriaId === undefined
        ? new HttpParams()
        : new HttpParams().set('categoriaId', categoriaId);

    return this.http.get<Producto[]>(`${this.apiUrl}/productos`, { params });
  }

  // GET /productos/stock-bajo?minimo=...: busca productos con stock bajo.
  listarStockBajo(minimo: number): Observable<Producto[]> {
    const params = new HttpParams().set('minimo', minimo);

    return this.http.get<Producto[]>(`${this.apiUrl}/productos/stock-bajo`, { params });
  }

  // GET /productos/{id}: trae un producto por su identificador.
  obtenerProducto(id: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.apiUrl}/productos/${id}`);
  }

  // POST /productos: envía al backend los datos del formulario para registrar.
  crearProducto(request: ProductoRequest): Observable<Producto> {
    return this.http.post<Producto>(`${this.apiUrl}/productos`, request);
  }

  // PUT /productos/{id}: envía al backend los cambios del formulario.
  actualizarProducto(id: number, request: ProductoRequest): Observable<Producto> {
    return this.http.put<Producto>(`${this.apiUrl}/productos/${id}`, request);
  }

  // DELETE /productos/{id}: solicita la baja lógica del producto.
  darDeBajaProducto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/productos/${id}`);
  }
}
