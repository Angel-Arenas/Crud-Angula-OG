import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Usuario, FormularioData } from '../modelos/usuario.model';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private readonly API_URL = 'http://localhost:8080/api/usuarios';

  constructor(private http: HttpClient) {}

  // ── GET /api/usuarios ─────────────────────────────────────────────
  // Listar todos (activos e inactivos)
  listarTodos(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.API_URL).pipe(
      catchError(this.manejarError)
    );
  }

  // ── GET /api/usuarios/estado?activo=true ──────────────────────────
  // Listar solo activos → tabla principal
  listar(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(`${this.API_URL}/estado?activo=true`).pipe(
      catchError(this.manejarError)
    );
  }

  // ── GET /api/usuarios/estado?activo=false ─────────────────────────
  // Listar eliminados → papelera
  listarEliminados(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(`${this.API_URL}/estado?activo=false`).pipe(
      catchError(this.manejarError)
    );
  }

  // ── GET /api/usuarios/{id} ────────────────────────────────────────
  obtenerPorId(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.API_URL}/${id}`).pipe(
      catchError(this.manejarError)
    );
  }

  // ── POST /api/usuarios ────────────────────────────────────────────
  // Body: { nombreCompleto, email, telefono, fechaNacimiento }
  crear(data: FormularioData): Observable<Usuario> {
    return this.http.post<Usuario>(this.API_URL, data).pipe(
      catchError(this.manejarError)
    );
  }

  // ── PUT /api/usuarios/{id} ────────────────────────────────────────
  // Body: { nombreCompleto, email, telefono, fechaNacimiento }
  actualizar(id: number, data: FormularioData): Observable<Usuario> {
    return this.http.put<Usuario>(`${this.API_URL}/${id}`, data).pipe(
      catchError(this.manejarError)
    );
  }

  // ── PATCH /api/usuarios/{id}/eliminar ─────────────────────────────
  // Eliminación lógica: estaActivo = false
  eliminar(id: number): Observable<Usuario> {
    return this.http.patch<Usuario>(`${this.API_URL}/${id}/eliminar`, {}).pipe(
      catchError(this.manejarError)
    );
  }

  // ── PATCH /api/usuarios/{id}/restaurar ────────────────────────────
  // Restauración lógica: estaActivo = true
  restaurar(id: number): Observable<Usuario> {
    return this.http.patch<Usuario>(`${this.API_URL}/${id}/restaurar`, {}).pipe(
      catchError(this.manejarError)
    );
  }

  // ── Manejador global de errores ───────────────────────────────────
  private manejarError(error: HttpErrorResponse): Observable<never> {
    let mensaje = 'Ocurrió un error inesperado.';
    if (error.status === 0) {
      mensaje = 'No se puede conectar con el servidor. Verifica que Spring Boot esté corriendo en el puerto 8080.';
    } else if (error.status === 400) {
      mensaje = error.error?.mensaje || 'Solicitud inválida.';
    } else if (error.status === 404) {
      mensaje = 'Usuario no encontrado.';
    } else if (error.status === 409) {
      mensaje = error.error?.mensaje || 'Ya existe un usuario con ese email.';
    } else if (error.status >= 500) {
      mensaje = 'Error interno del servidor. Revisa los logs de Spring Boot.';
    }
    return throwError(() => new Error(mensaje));
  }
}