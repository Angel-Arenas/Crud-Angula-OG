import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Usuario } from '../modelos/usuario.model';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  // ── URL base del backend Spring Boot ──────────────────────────────
  // Cuando el backend esté listo, esta URL apuntará al controlador REST
  // Ejemplo en Spring Boot: @RequestMapping("/api/usuarios")
  private readonly API_URL = 'http://localhost:8080/api/usuarios';

  constructor(private http: HttpClient) {}

  // ────────────────────────────────────────────────────────────────────
  // GET /api/usuarios
  // Spring Boot: @GetMapping
  // Retorna todos los usuarios activos
  // ────────────────────────────────────────────────────────────────────
  listar(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.API_URL).pipe(
      catchError(this.manejarError)
    );
  }

  // ────────────────────────────────────────────────────────────────────
  // GET /api/usuarios/{id}
  // Spring Boot: @GetMapping("/{id}")
  // Retorna un usuario por su ID
  // ────────────────────────────────────────────────────────────────────
  obtenerPorId(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.API_URL}/${id}`).pipe(
      catchError(this.manejarError)
    );
  }

  // ────────────────────────────────────────────────────────────────────
  // POST /api/usuarios
  // Spring Boot: @PostMapping
  // Body: { nombre, email, rol }
  // Crea un nuevo usuario
  // ────────────────────────────────────────────────────────────────────
  crear(usuario: Omit<Usuario, 'id' | 'eliminado'>): Observable<Usuario> {
    return this.http.post<Usuario>(this.API_URL, usuario).pipe(
      catchError(this.manejarError)
    );
  }

  // ────────────────────────────────────────────────────────────────────
  // PUT /api/usuarios/{id}
  // Spring Boot: @PutMapping("/{id}")
  // Body: { nombre, email, rol }
  // Actualiza un usuario existente
  // ────────────────────────────────────────────────────────────────────
  actualizar(id: number, usuario: Omit<Usuario, 'id' | 'eliminado'>): Observable<Usuario> {
    return this.http.put<Usuario>(`${this.API_URL}/${id}`, usuario).pipe(
      catchError(this.manejarError)
    );
  }

  // ────────────────────────────────────────────────────────────────────
  // DELETE /api/usuarios/{id}
  // Spring Boot: @DeleteMapping("/{id}")
  // Soft delete: el backend marca eliminado = true
  // ────────────────────────────────────────────────────────────────────
  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`).pipe(
      catchError(this.manejarError)
    );
  }

  // ────────────────────────────────────────────────────────────────────
  // PATCH /api/usuarios/{id}/restaurar
  // Spring Boot: @PatchMapping("/{id}/restaurar")
  // Restaura un usuario eliminado (eliminado = false)
  // ────────────────────────────────────────────────────────────────────
  restaurar(id: number): Observable<Usuario> {
    return this.http.patch<Usuario>(`${this.API_URL}/${id}/restaurar`, {}).pipe(
      catchError(this.manejarError)
    );
  }

  // ────────────────────────────────────────────────────────────────────
  // GET /api/usuarios/eliminados
  // Spring Boot: @GetMapping("/eliminados")
  // Retorna todos los usuarios en la papelera
  // ────────────────────────────────────────────────────────────────────
  listarEliminados(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(`${this.API_URL}/eliminados`).pipe(
      catchError(this.manejarError)
    );
  }

  // ────────────────────────────────────────────────────────────────────
  // Manejador global de errores HTTP
  // ────────────────────────────────────────────────────────────────────
  private manejarError(error: HttpErrorResponse): Observable<never> {
    let mensaje = 'Ocurrió un error inesperado.';

    if (error.status === 0) {
      // Error de red — el backend no está disponible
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