import { Component, OnInit, ViewChild, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { UsuariosService } from '../../services/usuarios';
import { Usuario } from '../../models/usuario.interface';
import { UsuarioFormComponent } from '../usuario-form/usuario-form';

/**
 * Componente principal que muestra la lista de usuarios en una tabla
 * Permite realizar operaciones CRUD mediante botones de acción
 */
@Component({
  selector: 'app-usuarios-list',
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatPaginatorModule,
    MatSortModule,
    MatDialogModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './usuarios-list.html',
  styleUrl: './usuarios-list.css',
})
export class UsuariosListComponent implements OnInit, AfterViewInit {
  // Columnas que se mostrarán en la tabla
  columnas: string[] = ['id', 'name', 'username', 'email', 'phone', 'website', 'acciones'];
  
  // DataSource que maneja los datos de la tabla con paginación y ordenamiento
  dataSource: MatTableDataSource<Usuario> = new MatTableDataSource<Usuario>();
  
  // Indica si se están cargando los datos
  loading = false;

  // Referencias a los componentes de paginación y ordenamiento
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private usuariosService: UsuariosService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  /**
   * Se ejecuta después de que la vista se inicialice
   * Configura el paginador y ordenamiento
   */
  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
    
    // Forzar el pageSize después de asignar el paginator
    if (this.paginator) {
      this.paginator.pageSize = 5;
      this.paginator.page.emit({
        pageIndex: 0,
        pageSize: 5,
        length: this.dataSource.data.length
      });
      this.cdr.detectChanges();
    }
  }

  /**
   * Carga la lista de usuarios desde la API
   * Muestra un spinner mientras se cargan los datos
   */
  cargarUsuarios(): void {
    this.loading = true;
    this.usuariosService.getUsuarios().subscribe({
      next: (data) => {
        this.dataSource.data = data;
        this.loading = false;
      },
      error: (error) => {
        this.mostrarMensaje('Error al cargar usuarios: ' + error.message, 'error');
        this.loading = false;
      }
    });
  }

  /**
   * Abre el diálogo para agregar un nuevo usuario
   * Al cerrar, si hay datos, los envía a la API
   */
  agregarUsuario(): void {
    const dialogRef = this.dialog.open(UsuarioFormComponent, {
      width: '600px',
      data: { usuario: null, titulo: 'Agregar Nuevo Usuario' }
    });

    dialogRef.afterClosed().subscribe(resultado => {
      if (resultado) {
        this.usuariosService.addUsuario(resultado).subscribe({
          next: (nuevoUsuario) => {
            // Agregar el nuevo usuario a la tabla
            const datos = this.dataSource.data;
            datos.unshift(nuevoUsuario); // Agregar al inicio
            this.dataSource.data = datos;
            this.mostrarMensaje('Usuario agregado exitosamente', 'success');
          },
          error: (error) => {
            this.mostrarMensaje('Error al agregar usuario: ' + error.message, 'error');
          }
        });
      }
    });
  }

  /**
   * Abre el diálogo para editar un usuario existente
   * @param usuario - Usuario a editar
   */
  editarUsuario(usuario: Usuario): void {
    const dialogRef = this.dialog.open(UsuarioFormComponent, {
      width: '600px',
      data: { usuario: { ...usuario }, titulo: 'Editar Usuario' } // Clonamos el objeto
    });

    dialogRef.afterClosed().subscribe(resultado => {
      if (resultado && usuario.id) {
        // Para IDs mayores a 10, JSONPlaceholder no los tiene, así que actualizamos localmente
        if (usuario.id > 10) {
          const index = this.dataSource.data.findIndex(u => u.id === usuario.id);
          if (index !== -1) {
            const datos = this.dataSource.data;
            datos[index] = { ...resultado, id: usuario.id };
            this.dataSource.data = datos;
          }
          this.mostrarMensaje('Usuario actualizado exitosamente (modo local)', 'success');
        } else {
          // Para IDs del 1-10, usar la API real
          this.usuariosService.updateUsuario(usuario.id, resultado).subscribe({
            next: (usuarioActualizado) => {
              // Actualizar el usuario en la tabla
              const index = this.dataSource.data.findIndex(u => u.id === usuario.id);
              if (index !== -1) {
                const datos = this.dataSource.data;
                datos[index] = usuarioActualizado;
                this.dataSource.data = datos;
              }
              this.mostrarMensaje('Usuario actualizado exitosamente', 'success');
            },
            error: (error) => {
              this.mostrarMensaje('Error al actualizar usuario: ' + error.message, 'error');
            }
          });
        }
      }
    });
  }

  /**
   * Elimina un usuario después de confirmar la acción
   * @param usuario - Usuario a eliminar
   */
  eliminarUsuario(usuario: Usuario): void {
    // Confirmación antes de eliminar
    if (confirm(`¿Está seguro de eliminar al usuario "${usuario.name}"?`)) {
      if (usuario.id) {
        this.usuariosService.deleteUsuario(usuario.id).subscribe({
          next: () => {
            // Remover el usuario de la tabla
            this.dataSource.data = this.dataSource.data.filter(u => u.id !== usuario.id);
            this.mostrarMensaje('Usuario eliminado exitosamente', 'success');
          },
          error: (error) => {
            this.mostrarMensaje('Error al eliminar usuario: ' + error.message, 'error');
          }
        });
      }
    }
  }

  /**
   * Aplica un filtro a la tabla de usuarios
   * @param event - Evento del input de búsqueda
   */
  aplicarFiltro(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    // Si hay paginador, volver a la primera página
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  /**
   * Muestra un mensaje en un SnackBar
   * @param mensaje - Texto a mostrar
   * @param tipo - Tipo de mensaje (success o error)
   */
  private mostrarMensaje(mensaje: string, tipo: 'success' | 'error'): void {
    this.snackBar.open(mensaje, 'Cerrar', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      panelClass: tipo === 'success' ? 'snackbar-success' : 'snackbar-error'
    });
  }
}
