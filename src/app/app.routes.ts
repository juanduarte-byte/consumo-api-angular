import { Routes } from '@angular/router';
import { UsuariosListComponent } from './components/usuarios-list/usuarios-list';

/**
 * Configuración de rutas de la aplicación
 * Define la navegación principal hacia el componente de lista de usuarios
 */
export const routes: Routes = [
  { path: '', redirectTo: '/usuarios', pathMatch: 'full' }, // Ruta raíz redirige a usuarios
  { path: 'usuarios', component: UsuariosListComponent }, // Ruta principal de la aplicación
  { path: '**', redirectTo: '/usuarios' } // Cualquier ruta no encontrada redirige a usuarios
];
