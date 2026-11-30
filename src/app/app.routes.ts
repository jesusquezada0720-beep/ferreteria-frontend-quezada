// Routes permite declarar las direcciones de la aplicación.
import { Routes } from '@angular/router';

// Pantalla del catálogo.
import { Catalogo } from './pages/catalogo/catalogo';

// Formulario para registrar o editar productos.
import { ProductoForm } from './pages/producto-form/producto-form';

// Direcciones disponibles en la aplicación.
export const routes: Routes = [
  // La dirección principal muestra el catálogo.
  { path: '', component: Catalogo },

  // Abre el formulario para registrar.
  { path: 'productos/nuevo', component: ProductoForm },

  // Abre el formulario para editar el producto indicado por su ID.
  { path: 'productos/:id/editar', component: ProductoForm },

  // Las direcciones desconocidas vuelven al catálogo.
  { path: '**', redirectTo: '' },
];
