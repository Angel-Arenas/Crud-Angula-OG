import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

// Componentes standalone hijos
import { UsuarioListaComponent }      from './components/usuario-lista/usuario-lista.component';
import { UsuarioFormularioComponent, FormularioData } from './components/usuario-formulario/usuario-formulario.component';
import { UsuarioPapeleraComponent }   from './components/usuario-papelera/usuario-papelera.component';

// Modelo y servicio
import { Usuario } from './modelos/usuario.model';
import { UsuarioService } from './servicios/usuario.service';

@Component({
  selector: 'app-root',
  standalone: true,   // ← standalone
  imports: [
    CommonModule,
    HttpClientModule,              // necesario para que HttpClient funcione en standalone
    UsuarioListaComponent,         // ← se importan directamente los componentes hijos
    UsuarioFormularioComponent,
    UsuarioPapeleraComponent,
  ],
  providers: [UsuarioService],     // ← el servicio se puede proveer aquí o en main.ts
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  // ── Estado de la UI ───────────────────────────────────────────────
  mostrarFormulario   = false;
  cargandoLista       = false;
  cargandoFormulario  = false;
  mensajeExito        = '';
  errorGlobal         = '';

  // ── Datos ─────────────────────────────────────────────────────────
  usuariosActivos:    Usuario[] = [];
  usuariosEliminados: Usuario[] = [];

  // ── @Input() hacia el formulario ──────────────────────────────────
  usuarioAEditar: Usuario | null = null;

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  // ── Carga inicial ─────────────────────────────────────────────────
  cargarUsuarios(): void {
    this.cargandoLista = true;
    this.errorGlobal   = '';

    this.usuarioService.listar().subscribe({
      next: (data) => {
        this.usuariosActivos = data;
        this.cargandoLista   = false;
      },
      error: (err: Error) => {
        this.errorGlobal   = err.message;
        this.cargandoLista = false;
      }
    });

    this.usuarioService.listarEliminados().subscribe({
      next: (data) => { this.usuariosEliminados = data; },
      error: () => {}
    });
  }

  // ── Recibe @Output() nuevo() de usuario-lista ─────────────────────
  onNuevo(): void {
    this.usuarioAEditar    = null;
    this.mostrarFormulario = true;
  }

  // ── Recibe @Output() editar(usuario) de usuario-lista ────────────
  onEditar(usuario: Usuario): void {
    this.usuarioAEditar    = usuario;
    this.mostrarFormulario = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ── Recibe @Output() guardar(data) de usuario-formulario ──────────
  onGuardar(data: FormularioData): void {
    this.cargandoFormulario = true;

    const accion$ = this.usuarioAEditar
      ? this.usuarioService.actualizar(this.usuarioAEditar.id, data)
      : this.usuarioService.crear(data);

    const msg = this.usuarioAEditar
      ? 'Usuario actualizado exitosamente.'
      : 'Usuario creado exitosamente.';

    accion$.subscribe({
      next: () => {
        this.mostrarMensaje(msg);
        this.cerrarFormulario();
        this.cargarUsuarios();
      },
      error: (err: Error) => {
        this.errorGlobal        = err.message;
        this.cargandoFormulario = false;
      }
    });
  }

  // ── Recibe @Output() cancelar() de usuario-formulario ─────────────
  onCancelar(): void {
    this.cerrarFormulario();
  }

  // ── Recibe @Output() eliminar(id) de usuario-lista ────────────────
  onEliminar(id: number): void {
    this.usuarioService.eliminar(id).subscribe({
      next: () => {
        this.mostrarMensaje('Usuario eliminado.');
        this.cargarUsuarios();
      },
      error: (err: Error) => { this.errorGlobal = err.message; }
    });
  }

  // ── Recibe @Output() restaurar(id) de usuario-papelera ───────────
  onRestaurar(id: number): void {
    this.usuarioService.restaurar(id).subscribe({
      next: () => {
        this.mostrarMensaje('Usuario restaurado exitosamente.');
        this.cargarUsuarios();
      },
      error: (err: Error) => { this.errorGlobal = err.message; }
    });
  }

  cerrarError(): void { this.errorGlobal = ''; }

  private cerrarFormulario(): void {
    this.mostrarFormulario  = false;
    this.usuarioAEditar     = null;
    this.cargandoFormulario = false;
  }

  private mostrarMensaje(msg: string): void {
    this.mensajeExito = msg;
    setTimeout(() => (this.mensajeExito = ''), 3500);
  }
}