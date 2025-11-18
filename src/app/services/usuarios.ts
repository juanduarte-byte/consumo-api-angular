import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Usuario } from '../models/usuario.interface';

/**
 * Servicio para gestionar operaciones CRUD de usuarios
 * Consume la API de JSONPlaceholder para demostración
 */
@Injectable({
  providedIn: 'root',
})
export class UsuariosService {
  // URL base de la API REST
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';

  constructor(private http: HttpClient) {}

  /**
   * Obtiene la lista completa de usuarios
   * @returns Observable con array de usuarios
   */
  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.apiUrl).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Obtiene un usuario específico por su ID
   * @param id - ID del usuario a buscar
   * @returns Observable con el usuario encontrado
   */
  getUsuario(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Crea un nuevo usuario
   * @param usuario - Datos del usuario a crear
   * @returns Observable con el usuario creado
   */
  addUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.post<Usuario>(this.apiUrl, usuario).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Actualiza un usuario existente
   * @param id - ID del usuario a actualizar
   * @param usuario - Nuevos datos del usuario
   * @returns Observable con el usuario actualizado
   */
  updateUsuario(id: number, usuario: Usuario): Observable<Usuario> {
    return this.http.put<Usuario>(`${this.apiUrl}/${id}`, usuario).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Elimina un usuario por su ID
   * @param id - ID del usuario a eliminar
   * @returns Observable vacío
   */
  deleteUsuario(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Maneja errores HTTP de forma centralizada
   * @param error - Error HTTP capturado
   * @returns Observable con el error
   */
  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Ocurrió un error desconocido';
    
    if (error.error instanceof ErrorEvent) {
      // Error del lado del cliente
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Error del lado del servidor
      errorMessage = `Código: ${error.status}\nMensaje: ${error.message}`;
    }
    
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
