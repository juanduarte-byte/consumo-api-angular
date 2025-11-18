import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { Usuario } from '../../models/usuario.interface';

/**
 * Interfaz para los datos que recibe el diálogo
 */
interface DialogData {
  usuario: Usuario | null;
  titulo: string;
}

/**
 * Componente de formulario para crear o editar usuarios
 * Se usa dentro de un MatDialog para mostrar formulario modal
 */
@Component({
  selector: 'app-usuario-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './usuario-form.html',
  styleUrl: './usuario-form.css',
})
export class UsuarioFormComponent implements OnInit {
  usuarioForm!: FormGroup;
  titulo: string;
  esEdicion: boolean;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<UsuarioFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData
  ) {
    this.titulo = data.titulo;
    this.esEdicion = data.usuario !== null;
  }

  ngOnInit(): void {
    this.inicializarFormulario();
  }

  /**
   * Inicializa el formulario reactivo con validaciones
   * Si hay un usuario (modo edición), precarga los datos
   */
  private inicializarFormulario(): void {
    this.usuarioForm = this.fb.group({
      name: [
        this.data.usuario?.name || '',
        [Validators.required, Validators.minLength(3)]
      ],
      username: [
        this.data.usuario?.username || '',
        [Validators.required, Validators.minLength(3)]
      ],
      email: [
        this.data.usuario?.email || '',
        [Validators.required, Validators.email]
      ],
      phone: [
        this.data.usuario?.phone || '',
        [Validators.required]
      ],
      website: [
        this.data.usuario?.website || '',
        [Validators.required]
      ]
    });
  }

  /**
   * Verifica si un campo del formulario tiene errores y fue tocado
   * @param campo - Nombre del campo a validar
   * @returns true si el campo tiene errores
   */
  tieneError(campo: string): boolean {
    const control = this.usuarioForm.get(campo);
    return !!(control && control.invalid && control.touched);
  }

  /**
   * Obtiene el mensaje de error específico para un campo
   * @param campo - Nombre del campo
   * @returns Mensaje de error descriptivo
   */
  obtenerMensajeError(campo: string): string {
    const control = this.usuarioForm.get(campo);
    
    if (control?.hasError('required')) {
      return 'Este campo es obligatorio';
    }
    
    if (control?.hasError('email')) {
      return 'Ingrese un email válido';
    }
    
    if (control?.hasError('minlength')) {
      const minLength = control.errors?.['minlength'].requiredLength;
      return `Mínimo ${minLength} caracteres`;
    }
    
    return '';
  }

  /**
   * Guarda el formulario si es válido
   * Cierra el diálogo y retorna los datos del usuario
   */
  guardar(): void {
    if (this.usuarioForm.valid) {
      // Si es edición, incluir el ID del usuario
      const usuarioData = this.esEdicion && this.data.usuario?.id
        ? { id: this.data.usuario.id, ...this.usuarioForm.value }
        : this.usuarioForm.value;
      
      this.dialogRef.close(usuarioData);
    } else {
      // Marcar todos los campos como tocados para mostrar errores
      Object.keys(this.usuarioForm.controls).forEach(key => {
        this.usuarioForm.get(key)?.markAsTouched();
      });
    }
  }

  /**
   * Cancela la operación y cierra el diálogo sin guardar
   */
  cancelar(): void {
    this.dialogRef.close();
  }
}
