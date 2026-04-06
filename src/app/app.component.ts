import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

import { UsuarioListaComponent }     from './components/usuario-lista/usuario-lista.component';
import { UsuarioFormularioComponent } from './components/usuario-formulario/usuario-formulario.component';
import { UsuarioPapeleraComponent }  from './components/usuario-papelera/usuario-papelera.component';

import { Usuario, FormularioData } from './modelos/usuario.model';
import { UsuarioService } from './servicios/usuario.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule,
    UsuarioListaComponent,
    UsuarioFormularioComponent,
    UsuarioPapeleraComponent,
  ],
  providers: [UsuarioService],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  mostrarFormulario   = false;
  cargandoLista       = false;
  cargandoFormulario  = false;
  mensajeExito        = '';
  errorGlobal         = '';

  usuariosActivos:    Usuario[] = [];
  usuariosEliminados: Usuario[] = [];
  usuarioAEditar:     Usuario | null = null;

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.cargandoLista = true;
    this.errorGlobal   = '';

    // GET /api/usuarios/estado?activo=true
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

    // GET /api/usuarios/estado?activo=false
    this.usuarioService.listarEliminados().subscribe({
      next: (data) => { this.usuariosEliminados = data; },
      error: () => {}
    });
  }

  onNuevo(): void {
    this.usuarioAEditar    = null;
    this.mostrarFormulario = true;
  }

  onEditar(usuario: Usuario): void {
    this.usuarioAEditar    = usuario;
    this.mostrarFormulario = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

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

  onCancelar(): void {
    this.cerrarFormulario();
  }

  // PATCH /api/usuarios/{id}/eliminar
  onEliminar(id: number): void {
    this.usuarioService.eliminar(id).subscribe({
      next: () => {
        this.mostrarMensaje('Usuario eliminado.');
        this.cargarUsuarios();
      },
      error: (err: Error) => { this.errorGlobal = err.message; }
    });
  }

  // PATCH /api/usuarios/{id}/restaurar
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