// Component define la pantalla principal de Angular.
import { Component } from '@angular/core';

// RouterLink permite navegar con enlaces.
// RouterOutlet muestra la pantalla correspondiente a la ruta elegida.
import { RouterLink, RouterOutlet } from '@angular/router';

// Configuración del componente principal.
@Component({
  // Nombre que Angular usa para identificar el componente principal.
  selector: 'app-root',

  // Herramientas de navegación que utilizará el HTML principal.
  imports: [RouterLink, RouterOutlet],

  // HTML y CSS de la estructura general de la aplicación.
  templateUrl: './app.html',
  styleUrl: './app.css',
})

// Componente raíz, es decir, el contenedor general de la aplicación.
export class App {}
