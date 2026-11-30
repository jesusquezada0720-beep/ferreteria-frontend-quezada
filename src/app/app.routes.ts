// Routes permite declarar las direcciones de la aplicación.
import { Routes } from '@angular/router';

// La pantalla del catálogo.
import { Catalogo } from './pages/catalogo/catalogo';

// En este primer commit, la ruta principal abre el catálogo.
export const routes: Routes = [
  { path: '', component: Catalogo },

  // Las direcciones desconocidas vuelven al catálogo.
  { path: '**', redirectTo: '' },
];
