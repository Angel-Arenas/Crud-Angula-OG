import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Usuario } from '../modelos/usuario.model';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  // ── URL base del backend Spring Boot ──────────────────────────────
  // Ejemplo en Spring Boot: @RequestMapping("/api/usuarios")
  private readonly API_URL = 'http://localhost:8080/api/usuarios';

  constructor(private http: HttpClient) {}

  // GET /api/usuarios — @GetMapping
  listar(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.API_URL).pipe(
      catchError(this.manejarError)
    );
  }

  // GET /api/usuarios/{id} — @GetMapping("/{id}")
  obtenerPorId(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.API_URL}/${id}`).pipe(
      catchError(this.manejarError)
    );
  }

  // POST /api/usuarios — @PostMapping
  crear(usuario: Omit<Usuario, 'id' | 'eliminado'>): Observable<Usuario> {
    return this.http.post<Usuario>(this.API_URL, usuario).pipe(
      catchError(this.manejarError)
    );
  }

  // PUT /api/usuarios/{id} — @PutMapping("/{id}")
  actualizar(id: number, usuario: Omit<Usuario, 'id' | 'eliminado'>): Observable<Usuario> {
    return this.http.put<Usuario>(`${this.API_URL}/${id}`, usuario).pipe(
      catchError(this.manejarError)
    );
  }

  // DELETE /api/usuarios/{id} — @DeleteMapping("/{id}")
  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`).pipe(
      catchError(this.manejarError)
    );
  }

  // PATCH /api/usuarios/{id}/restaurar — @PatchMapping("/{id}/restaurar")
  restaurar(id: number): Observable<Usuario> {
    return this.http.patch<Usuario>(`${this.API_URL}/${id}/restaurar`, {}).pipe(
      catchError(this.manejarError)
    );
  }

  // GET /api/usuarios/eliminados — @GetMapping("/eliminados")
  listarEliminados(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(`${this.API_URL}/eliminados`).pipe(
      catchError(this.manejarError)
    );
  }

  private manejarError(error: HttpErrorResponse): Observable<never> {
    let mensaje = 'Ocurrió un error inesperado.';
    if (error.status === 0) {
      mensaje = 'No se puede conectar con el servidor. Verifica que Spring Boot esté corriendo en el puerto 8080.';
    } else if (error.status === 400) {
      mensaje = error.error?.mensaje || 'Solicitud inválida.';
    } else if (error.status === 404) {
      mensaje = 'Usuario no encontrado.';
    } else if (error.status === 409) {
      mensaje = 'Ya existe un usuario con ese email.';
    } else if (error.status >= 500) {
      mensaje = 'Error interno del servidor. Revisa los logs de Spring Boot.';
    }
    return throwError(() => new Error(mensaje));
  }
}